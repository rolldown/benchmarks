#!/usr/bin/env node

import { existsSync, readFileSync, writeFileSync } from 'node:fs';

// Extract just the table from each result (skip the "Running benchmarks..." lines)
function extractTable(output) {
  const lines = output.split('\n');
  const tableStart = lines.findIndex(line => line.startsWith('| Tool'));
  if (tableStart === -1) return output;
  return lines.slice(tableStart).join('\n').trimEnd();
}

function buildBenchmarkSection(startMarker, endMarker, filename, date) {
  const ubuntuResults = readFileSync(`./results/benchmark-ubuntu-latest/${filename}`, 'utf-8');
  const macosResults = readFileSync(`./results/benchmark-macos-latest/${filename}`, 'utf-8');
  const windowsResults = readFileSync(`./results/benchmark-windows-latest/${filename}`, 'utf-8');

  const ubuntuTable = extractTable(ubuntuResults);
  const macosTable = extractTable(macosResults);
  const windowsTable = extractTable(windowsResults);

  return `${startMarker}

### Ubuntu Latest (updated ${date})

${ubuntuTable}


### macOS Latest (updated ${date})

${macosTable}


### Windows Latest (updated ${date})

${windowsTable}


${endMarker}`;
}

function replaceSection(content, startMarker, endMarker, section) {
  if (content.includes(startMarker) && content.includes(endMarker)) {
    const startIndex = content.indexOf(startMarker);
    const endIndex = content.indexOf(endMarker) + endMarker.length;
    return content.substring(0, startIndex) + section + content.substring(endIndex);
  }
  console.warn(`Markers ${startMarker} / ${endMarker} not found in README.md, appending to end`);
  return content + '\n\n' + section;
}

const date = new Date().toISOString().split('T')[0];
const readmePath = './README.md';
let updatedReadme = readFileSync(readmePath, 'utf-8');

const benchmarks = [
  {
    filename: 'benchmark-output.txt',
    startMarker: '<!-- BENCHMARK_START -->',
    endMarker: '<!-- BENCHMARK_END -->',
  },
  {
    filename: 'benchmark-react-dashboard-output.txt',
    startMarker: '<!-- REACT_DASHBOARD_BENCHMARK_START -->',
    endMarker: '<!-- REACT_DASHBOARD_BENCHMARK_END -->',
  },
];

for (const { filename, startMarker, endMarker } of benchmarks) {
  const allPresent = ['ubuntu', 'macos', 'windows'].every(os =>
    existsSync(`./results/benchmark-${os}-latest/${filename}`),
  );
  if (!allPresent) {
    console.warn(`Skipping ${filename}: benchmark results not found for all platforms`);
    continue;
  }
  const section = buildBenchmarkSection(startMarker, endMarker, filename, date);
  updatedReadme = replaceSection(updatedReadme, startMarker, endMarker, section);
}

writeFileSync(readmePath, updatedReadme);

console.log('README.md updated successfully');
