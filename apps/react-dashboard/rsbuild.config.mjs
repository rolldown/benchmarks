import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

export default defineConfig({
  plugins: [pluginReact()],
  mode: 'production',
  source: {
    entry: { index: './src/index.tsx' },
  },
  // Use Rspack's ordinary shared-chunk rules, without Rsbuild's vendor presets.
  splitChunks: { preset: 'none', chunks: 'async' },
  performance: {
    printFileSize: {
      compressed: false,
    },
  },
  output: {
    distPath: 'dist-rsbuild',
    sourceMap: { js: 'source-map', css: true },
    dataUriLimit: 0,
  },
  tools: {
    htmlPlugin: false,
  },
});
