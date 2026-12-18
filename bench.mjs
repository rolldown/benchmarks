#!/usr/bin/env node

import { execSync } from 'node:child_process';
import { existsSync, readdirSync, rmSync, statSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { gzipSync } from 'node:zlib';

// Parse command line arguments
const { values } = parseArgs({
  options: {
    app: {
      type: 'string',
      default: 'apps/10000',
    },
    exclude: {
      type: 'string',
      multiple: true,
    },
    json: {
      type: 'string',
    },
    help: {
      type: 'boolean',
      short: 'h',
    },
  },
});

// Show help
if (values.help) {
  console.log(`Usage: node bench.mjs [OPTIONS]

Options:
  --app APP        App directory to benchmark (default: apps/10000)
                   Available: apps/1000, apps/3000, apps/5000, apps/10000, apps/react-dashboard, apps/rome, apps/three10x
  --exclude TOOLS  Exclude comma-separated tools (can be repeated)
  --json FILE      Export results to JSON file
  -h, --help       Show this help message

Example:
  node bench.mjs --app apps/5000
  node bench.mjs --exclude rollup
  node bench.mjs --json results.json`);
  process.exit(0);
}

const app = values.app;
const jsonOutput = values.json;

// Determine hyperfine binary name based on platform
const hyperfineBin = process.platform === 'win32' ? 'hyperfine.exe' : 'hyperfine';

// Check if hyperfine is installed
try {
  execSync(`${hyperfineBin} --version`, { stdio: 'ignore' });
} catch (error) {
  console.error('Error: hyperfine is not installed.');
  console.error('Please install it from: https://github.com/sharkdp/hyperfine');
  console.error('  macOS: brew install hyperfine');
  console.error('  Linux: apt install hyperfine / pacman -S hyperfine');
  console.error('  Windows: choco install hyperfine');
  process.exit(1);
}

// Check if app directory exists
if (!existsSync(app)) {
  console.error(`Error: App directory '${app}' does not exist`);
  process.exit(1);
}

// Helper function to escape shell arguments cross-platform
function escapeShellArg(arg) {
  if (process.platform === 'win32') {
    // Windows: wrap in double quotes and escape inner double quotes
    return `"${arg.replace(/"/g, '\\"')}"`;
  } else {
    // Unix: wrap in single quotes and escape single quotes
    return `'${arg.replace(/'/g, "'\\''")}'`;
  }
}

const toolDisplayNames = {
  'vite': 'vite',
  'rsbuild': 'rsbuild',
  'rspack': 'rspack',
  'rollup': 'rollup',
  'rolldown': 'rolldown',
  'esbuild': 'esbuild',
  'parcel': 'parcel',
  'bun': 'bun'
};
const excludedTools = new Set(
  (values.exclude || [])
    .flatMap(value => value.split(','))
    .map(tool => tool.trim())
    .filter(Boolean)
);
const unknownExcludedTools = [...excludedTools].filter(tool => !Object.hasOwn(toolDisplayNames, tool));
if (unknownExcludedTools.length > 0) {
  console.error(`Error: Unknown tool(s) in --exclude: ${unknownExcludedTools.join(', ')}`);
  console.error(`Available tools: ${Object.keys(toolDisplayNames).join(', ')}`);
  process.exit(1);
}
const { scripts = {} } = JSON.parse(readFileSync(join(app, 'package.json'), 'utf-8'));
const tools = Object.keys(toolDisplayNames).filter(
  tool => Object.hasOwn(scripts, `build:${tool}`) && !excludedTools.has(tool)
);
if (tools.length === 0) {
  console.error(`Error: App directory '${app}' has no benchmark build scripts to run`);
  process.exit(1);
}
if (Object.hasOwn(scripts, 'generate')) {
  execSync('node --run generate', { stdio: ['ignore', 'ignore', 'inherit'], cwd: app });
}
for (const tool of tools) {
  rmSync(join(app, `dist-${tool}`), { recursive: true, force: true });
}
const tempJsonFile = '.bench-temp.json';

// Build hyperfine command with proper quoting
let cmd = `${hyperfineBin} --export-json ${escapeShellArg(tempJsonFile)}`;
for (const tool of tools) {
  const displayName = toolDisplayNames[tool] || tool;
  cmd += ` -n ${escapeShellArg(displayName)} ${escapeShellArg(`node --run build:${tool}`)}`;
}

console.log(`Running benchmarks for: ${tools.join(', ')}`);
console.log(`App: ${app}`);
console.log('');

execSync(cmd, { stdio: 'inherit', shell: true, cwd: app });

// Parse benchmark results and clean up temp file
const tempJsonPath = join(app, tempJsonFile);
let benchmarkJson;
try {
  benchmarkJson = JSON.parse(readFileSync(tempJsonPath, 'utf-8'));
} finally {
  rmSync(tempJsonPath, { force: true });
}

if (!Array.isArray(benchmarkJson.results) || benchmarkJson.results.length === 0) {
  throw new Error('Hyperfine JSON output contains no benchmark results');
}

// Get file sizes
const fileSizes = getFileSizes(app, tools);

// Get tool versions
const toolVersions = getToolVersions(tools);

// Create reverse mapping from display names to internal tool names
const displayNameToTool = Object.entries(toolDisplayNames).reduce((acc, [tool, displayName]) => {
  acc[displayName] = tool;
  return acc;
}, {});

// Combine results
const results = benchmarkJson.results.map((result) => {
  // Extract tool name from the command or use the command itself (which might be the display name)
  let toolName = result.command.match(/node --run build:(\w+)/)?.[1];

  // If we couldn't extract from command, result.command might be the display name
  // Try to map it back to the internal tool name
  if (!toolName) {
    toolName = displayNameToTool[result.command] || result.command;
  }

  const sizeData = fileSizes.find(s => s.tool === toolName);

  // Get version using the internal tool name (before display name mapping)
  const version = toolVersions[toolName] || 'unknown';

  // Get display name for the tool
  const displayName = toolDisplayNames[toolName] || toolName;

  const { mean, stddev } = extractTiming(result);

  return {
    tool: displayName,
    version: version,
    mean,
    stddev,
    jsSize: sizeData?.jsSize || 0,
    jsGzipSize: sizeData?.jsGzipSize || 0,
    cssSize: sizeData?.cssSize || 0,
    mapSize: sizeData?.mapSize || 0,
    totalSize: (sizeData?.jsSize || 0) + (sizeData?.cssSize || 0),
  };
});

// Sort by build time
results.sort((a, b) => a.mean - b.mean);

// Display combined results
console.log('');
console.log('Benchmark Results (sorted by time):');
displayResults(results);

// Save to user's JSON file if specified
if (jsonOutput) {
  const output = {
    results: results.map(r => ({
      tool: r.tool,
      version: r.version,
      time_ms: (r.mean * 1000).toFixed(2),
      stddev_ms: (r.stddev * 1000).toFixed(2),
      js_size: formatSize(r.jsSize),
      js_gzip_size: formatSize(r.jsGzipSize),
      css_size: formatSize(r.cssSize),
      sourcemaps_size: formatSize(r.mapSize),
    })),
  };
  writeFileSync(jsonOutput, JSON.stringify(output, null, 2));
}

function extractTiming(result) {
  const timing = result.summary?.time_wall_clock ?? result;
  if (timing.unit !== undefined && timing.unit !== 'second') {
    throw new Error(
      `Unsupported hyperfine time unit for "${result.name || result.command}": ${timing.unit}`,
    );
  }
  const { mean, stddev } = timing;
  if (!Number.isFinite(mean) || mean <= 0 || !Number.isFinite(stddev) || stddev < 0) {
    throw new Error(
      `Invalid hyperfine timing for "${result.name || result.command}": mean=${mean}, stddev=${stddev}`,
    );
  }
  return { mean, stddev };
}

function getToolVersions(tools) {
  // Map tool names to their version commands
  const toolCommandMap = {
    'vite': 'pnpm vite --version',
    'rsbuild': 'pnpm rsbuild --version',
    'rspack': 'pnpm rspack --version',
    'rollup': 'pnpm rollup --version',
    'rolldown': 'pnpm rolldown --version',
    'esbuild': 'pnpm esbuild --version',
    'parcel': 'pnpm parcel --version',
    'bun': 'bun --version',
  };

  const versions = {};
  for (const tool of tools) {
    const command = toolCommandMap[tool];
    if (!command) continue;
    try {
      const output = execSync(command, {
        encoding: 'utf-8',
        stdio: ['pipe', 'pipe', 'pipe'],
        shell: true
      }).trim();

      // Extract version number from various formats:
      // - "0.27.0" (esbuild, bun)
      // - "vite/7.2.2 darwin-arm64 node-v24.11.0" (vite)
      // - "rspack/1.6.1 darwin-arm64 node-v24.11.0" (rspack)
      // - "Rsbuild v1.6.3\n\nrsbuild/1.6.3 ..." (rsbuild)
      // - "rolldown v1.0.0-beta.48" (rolldown)
      const match = output.match(/(?:^|[/\s]v?)(\d+\.\d+\.\d+(?:-[^\s]+)?)/);
      versions[tool] = match ? match[1] : 'unknown';
    } catch (error) {
      versions[tool] = 'unknown';
    }
  }

  return versions;
}

function walkDirectory(dir) {
  const files = [];
  const entries = readdirSync(dir);

  for (const entry of entries) {
    const fullPath = join(dir, entry);
    const stats = statSync(fullPath);

    if (stats.isDirectory()) {
      files.push(...walkDirectory(fullPath));
    } else if (stats.isFile()) {
      files.push(fullPath);
    }
  }

  return files;
}

function getFileSizes(appDir, tools) {
  const results = [];

  for (const tool of tools) {
    const distDir = join(appDir, `dist-${tool}`);

    if (!existsSync(distDir)) {
      results.push({ tool, jsSize: 0, jsGzipSize: 0, cssSize: 0, mapSize: 0 });
      continue;
    }

    let jsSize = 0;
    let jsGzipSize = 0;
    let cssSize = 0;
    let mapSize = 0;

    try {
      const files = walkDirectory(distDir);
      for (const filePath of files) {
        const stats = statSync(filePath);

        if (filePath.endsWith('.js.map') || filePath.endsWith('.css.map')) {
          mapSize += stats.size;
        } else if (filePath.endsWith('.js')) {
          jsSize += stats.size;
          if (stats.size > 0) {
            jsGzipSize += gzipSync(readFileSync(filePath)).length;
          }
        } else if (filePath.endsWith('.css')) {
          cssSize += stats.size;
        }
      }

      results.push({ tool, jsSize, jsGzipSize, cssSize, mapSize });
    } catch (error) {
      results.push({ tool, jsSize: 0, jsGzipSize: 0, cssSize: 0, mapSize: 0 });
    }
  }

  return results;
}

function displayResults(results) {
  // Find the minimum mean time for comparison
  const minMean = Math.min(...results.map(r => r.mean));
  const canRank = results.length > 1;
  const minPositive = (getter) =>
    canRank && results.every(r => getter(r) > 0)
      ? Math.min(...results.map(getter))
      : null;
  const minJsSize = minPositive(r => r.jsSize);
  const minJsGzipSize = minPositive(r => r.jsGzipSize);
  const minMapSize = minPositive(r => r.mapSize);
  const markBest = (value, isBest) => (isBest ? `🏆 ${value}` : value);

  // Calculate column widths
  const data = results.map(result => {
    const meanMs = (result.mean * 1000).toFixed(2);
    const stddevMs = (result.stddev * 1000).toFixed(2);
    // Pad to format: "XXXX.XX ± XXX.XX ms"
    const meanPadded = meanMs.padStart(7);   // Max: "9999.99"
    const stddevPadded = stddevMs.padStart(6); // Max: "999.99"
    const time = `${meanPadded} ± ${stddevPadded} ms`;
    const comparison = (result.mean / minMean).toFixed(1) + 'x';
    return {
      tool: result.tool,
      version: result.version,
      time: canRank && result.mean === minMean ? `🏆 ${time.trimStart()}` : time,
      comparison: comparison,
      js: result.jsSize > 0 ? markBest(formatSize(result.jsSize), result.jsSize === minJsSize) : 'not found',
      jsGzip: result.jsGzipSize > 0 ? markBest(formatSize(result.jsGzipSize), result.jsGzipSize === minJsGzipSize) : 'not found',
      css: result.cssSize > 0 ? formatSize(result.cssSize) : 'not found',
      maps: result.mapSize > 0 ? markBest(formatSize(result.mapSize), result.mapSize === minMapSize) : 'not found',
    };
  });

  const colWidths = {
    tool: Math.max(4, ...data.map(d => d.tool.length)),
    version: Math.max(7, ...data.map(d => d.version.length)),
    time: Math.max(25, ...data.map(d => d.time.length)),
    comparison: Math.max(10, ...data.map(d => d.comparison.length)),
    js: Math.max(2, ...data.map(d => d.js.length)),
    jsGzip: Math.max(9, ...data.map(d => d.jsGzip.length)),
    css: Math.max(3, ...data.map(d => d.css.length)),
    maps: Math.max(10, ...data.map(d => d.maps.length)),
  };

  // Print markdown table header
  console.log(
    '| ' + 'Tool'.padEnd(colWidths.tool) +
    ' | ' + 'Version'.padEnd(colWidths.version) +
    ' | ' + 'Time (mean ± σ)'.padEnd(colWidths.time) +
    ' | ' + 'Comparison'.padEnd(colWidths.comparison) +
    ' | ' + 'JS'.padEnd(colWidths.js) +
    ' | ' + 'JS (gzip)'.padEnd(colWidths.jsGzip) +
    ' | ' + 'CSS'.padEnd(colWidths.css) +
    ' | ' + 'Sourcemaps'.padEnd(colWidths.maps) +
    ' |'
  );

  console.log(
    '| ' + '-'.repeat(colWidths.tool) +
    ' | ' + '-'.repeat(colWidths.version) +
    ' | ' + '-'.repeat(colWidths.time - 1) + ':' +
    ' | ' + '-'.repeat(colWidths.comparison) +
    ' | ' + '-'.repeat(colWidths.js) +
    ' | ' + '-'.repeat(colWidths.jsGzip) +
    ' | ' + '-'.repeat(colWidths.css) +
    ' | ' + '-'.repeat(colWidths.maps) +
    ' |'
  );

  // Print rows
  for (const row of data) {
    console.log(
      '| ' + row.tool.padEnd(colWidths.tool) +
      ' | ' + row.version.padEnd(colWidths.version) +
      ' | ' + row.time.padStart(colWidths.time) +
      ' | ' + row.comparison.padEnd(colWidths.comparison) +
      ' | ' + row.js.padEnd(colWidths.js) +
      ' | ' + row.jsGzip.padEnd(colWidths.jsGzip) +
      ' | ' + row.css.padEnd(colWidths.css) +
      ' | ' + row.maps.padEnd(colWidths.maps) +
      ' |'
    );
  }
}

function formatSize(bytes) {
  if (bytes === 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
