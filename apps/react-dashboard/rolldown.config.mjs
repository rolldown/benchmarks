import { readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { transform } from 'lightningcss';
import { defineConfig } from 'rolldown';

const benchDir = import.meta.dirname;

function dashboardStyles() {
  const stylesheets = new Map();
  const isModule = (id) => id.endsWith('.module.css');

  return {
    name: 'dashboard-styles',
    buildStart() {
      stylesheets.clear();
    },
    load: {
      filter: { id: /\.css$/ },
      async handler(id) {
        const filename = relative(benchDir, id).replaceAll('\\', '/');
        const code = await readFile(id);
        const result = transform({
          filename,
          code,
          cssModules: isModule(id),
          minify: true,
        });
        stylesheets.set(filename, result.code.toString());

        if (!result.exports) return { code: 'export {};', moduleType: 'js' };
        const classes = Object.fromEntries(
          Object.keys(result.exports).sort().map((name) => [name, result.exports[name].name]),
        );
        return {
          code: 'export default ' + JSON.stringify(classes) + ';',
          moduleType: 'js',
          moduleSideEffects: false,
        };
      },
    },
    generateBundle(_options, output) {
      const entry = Object.values(output).find((file) => file.type === 'chunk' && file.isEntry);
      if (!entry) this.error('The dashboard entry was not emitted');
      const source = [...stylesheets.keys()]
        .sort((a, b) => Number(isModule(a)) - Number(isModule(b)) || a.localeCompare(b))
        .map((id) => stylesheets.get(id))
        .join('\n');
      const css = this.emitFile({ type: 'asset', name: 'dashboard.css', source });
      this.emitFile({
        type: 'asset',
        fileName: 'index.html',
        source: [
          '<!doctype html>',
          '<html lang="en">',
          '<meta charset="utf-8">',
          '<meta name="viewport" content="width=device-width, initial-scale=1">',
          '<title>Operations Dashboard</title>',
          '<link rel="stylesheet" href="./' + this.getFileName(css) + '">',
          '<div id="root"></div>',
          '<script type="module" src="./' + entry.fileName + '"></script>',
          '</html>',
          '',
        ].join('\n'),
      });
    },
  };
}

export default defineConfig({
  cwd: benchDir,
  input: { index: './src/index.tsx' },
  platform: 'browser',
  tsconfig: join(benchDir, 'tsconfig.json'),
  logLevel: 'warn',
  preserveEntrySignatures: false,
  checks: { moduleLevelDirective: false },
  // Skip unused re-exports of side-effect-free barrel files. Parcel and Rspack do this by default.
  experimental: { lazyBarrel: true },
  resolve: {
    mainFields: ['browser', 'module', 'jsnext:main', 'jsnext', 'main'],
    conditionNames: ['module', 'browser', 'production'],
  },
  transform: { define: { 'process.env.NODE_ENV': '"production"' } },
  moduleTypes: { '.svg': 'asset' },
  plugins: [dashboardStyles()],
  output: {
    dir: 'dist-rolldown',
    cleanDir: true,
    format: 'esm',
    generatedCode: { preset: 'es2015' },
    topLevelVar: true,
    comments: { annotation: false, jsdoc: false, legal: false },
    entryFileNames: '[name].js',
    chunkFileNames: 'assets/[name]-[hash].js',
    assetFileNames: 'assets/[name]-[hash][extname]',
    sourcemap: true,
    minify: true,
  },
});
