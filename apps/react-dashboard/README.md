# React dashboard

A synthetic enterprise operations dashboard with 60 lazy routes across 8 business domains, CSS Modules, and 37 common libraries, including React, TanStack Router, Zod, and Recharts.

Imported from [`rstackjs/build-tools-performance`](https://github.com/rstackjs/build-tools-performance) (`cases/react-dashboard`, MIT, commit `3515e73a`).

## Running

From the repository root:

```bash
node bench.mjs --app apps/react-dashboard
```

`src/generated/` is not committed; `bench.mjs` runs `node generate.mjs` automatically before timing (a no-op when the generated sources are up to date). You can also regenerate manually:

```bash
cd apps/react-dashboard
node --run generate
# Regenerate sources after manual edits or partial deletion
node generate.mjs --force
```

## Details

- Generates over 24,000 reachable application modules before timing; dependencies, declarations, CSS, and assets are excluded from this count. Edit `workload.mjs` or `generate.mjs` to change its size.
- Uses CSS Modules, global CSS, SVG assets, and 60 dynamic `import()` lazy routes.
- All tools build the same `./src/index.tsx` entry in production mode with minification, code splitting, and source maps enabled (gzip disabled).
- Standalone `rolldown` compiles CSS Modules and global CSS with Lightning CSS into one stylesheet (linked from an emitted `index.html`) and emits SVG assets with Rolldown's `asset` module type; both `rolldown` and `vite` enable `experimental: { lazyBarrel: true }` (matching Parcel and Rspack's default barrel optimization).
