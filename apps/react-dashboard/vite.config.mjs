import { defineConfig } from 'vite';

// Vite bundles with Rolldown; unlike plain Rolldown CLI it also bundles CSS
// (including CSS Modules) and emits imported assets as files.
export default defineConfig({
  logLevel: 'warn',
  // No public/ copy step or HTML entry: build the same JS entry as the other tools.
  publicDir: false,
  build: {
    outDir: 'dist-vite',
    emptyOutDir: true,
    target: 'esnext',
    sourcemap: true,
    minify: true,
    cssMinify: true,
    // Emit assets as files like the other tools instead of inlining small ones.
    assetsInlineLimit: 0,
    reportCompressedSize: false,
    chunkSizeWarningLimit: Infinity,
    modulePreload: false,
    rolldownOptions: {
      input: { index: './src/index.tsx' },
      checks: { moduleLevelDirective: false },
      // Skip unused re-exports of side-effect-free barrel files. Parcel and Rspack do this by default.
      experimental: { lazyBarrel: true },
      output: { entryFileNames: '[name].js' },
    },
  },
});
