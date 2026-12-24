# Rolldown Benchmark

## Source apps

- Apps containing a mix of React JSX components and plain JS from `node_modules`, with total modules ranging from 2.4k to 19k:
  - `apps/1000`: 2413 modules(1000 JSX components + 1413 JS modules in node_modules)
  - `apps/3000`: 5714 modules(3000 JSX components + 2714 JS modules in node_modules)
  - `apps/5000`: 9014 modules(5000 JSX components + 4014 JS modules in node_modules)
  - `apps/10000`: 19014 modules(10000 JSX components + 9014 JS modules in node_modules)
- The original esbuild `three10x` benchmark
- `rome` based on https://github.com/rome/tools/tree/archived-js, total 1195 typescript file
- Forked from [rstackjs/build-tools-performance](https://github.com/rstackjs/build-tools-performance) (`cases/react-dashboard`, MIT):
  - `apps/react-dashboard`: A synthetic enterprise operations dashboard with 60 lazy routes, ~24k generated TSX/TS modules, CSS Modules, and 37 common libraries (React, TanStack Router, Zod, Recharts, etc.).

## Configuration

All tools are configured to use a minimal configuration (as close to default settings as possible) that:
* enables production mode
    * enables minification
    * enables sourcemaps
* disables gzip
* includes process startup time (this advantages fully native tools, reflecting real-world CLI usage)

Notes on `apps/react-dashboard`:
* Standalone `rolldown` uses a Lightning CSS plugin to compile CSS Modules into one stylesheet and Rolldown's `asset` module type for SVG assets; both `rolldown` and `vite` enable `experimental: { lazyBarrel: true }` (matching Parcel and Rspack's default barrel optimization).
* All tools bundle the same `./src/index.tsx` entry with code splitting enabled for the 60 lazy routes.

## How to run

1. Install deps with `pnpm install` in workspace root
2. `cd` to the apps you want to benchmark, e.g. `apps/10000`
3. An individual tool's benchmark can be run via its corresponding npm script in that app.
4. We recommend running the benchmarks with `node --run` or `bun run` to minimize package manager script runner overhead, and use [hyperfine](https://github.com/sharkdp/hyperfine) for comparing across tools:

  ```
  hyperfine --warmup 1 --runs 3 \
    'node --run build:rolldown' \
    'node --run build:esbuild' \
    'node --run build:rspack' \
    'node --run build:parcel'
  ```

### Result Variance

Due to different native languages and architectural differences, the results may have heavy variance depending on what operating system and hardware you are using the run the benchmarks. This is why we recommend you run the benchmark on your own system to determine the number's relevance to your daily work.

## Reference Results

### Notes

- The following results are run on specific system / hardware and may not match results on different systems. They are for reference only. We strongly recommend you run it on systems close to your work environment.

- Included tools are publishing new versions with improvements constantly. While we try our best to update them periodically, numbers published here are not guaranteed to be always up-to-date.

- Results are automatically updated via GitHub Actions CI running on Ubuntu, macOS, and Windows runners whenever a tool is updated.

- Rollup is skipped in CI runs due to long build times, but its configs and `build:rollup` scripts remain available in each app to run locally.

### Benchmark Results for `apps/10000`

<!-- BENCHMARK_START -->

### Ubuntu Latest (updated 2026-12-24)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.5.0         |     🏆 669.70 ±  30.71 ms | 1.0x       | 4.95 MB    | 1.44 MB    | 38 B      | 13.86 MB    |
| parcel   | 3.0.0-alpha.5 |        819.19 ±  56.00 ms | 1.2x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.13 MB    |
| rolldown | 1.6.0         |       1353.40 ±  18.70 ms | 2.0x       | 4.89 MB    | 1.32 MB    | not found | 12.72 MB    |
| vite     | 8.4.5         |       1718.31 ±  12.66 ms | 2.6x       | 🏆 4.88 MB | 1.32 MB    | not found | 13.43 MB    |
| esbuild  | 0.28.2        |       1918.82 ±  21.35 ms | 2.9x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.26 MB    |
| rspack   | 2.3.7         |       1945.86 ±  12.79 ms | 2.9x       | 4.95 MB    | 1.32 MB    | not found | 12.24 MB    |
| rsbuild  | 2.3.10        |       2275.12 ±  38.18 ms | 3.4x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.08 MB |


### macOS Latest (updated 2026-12-24)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.5.0         |    🏆 1044.57 ± 108.80 ms | 1.0x       | 4.95 MB    | 1.44 MB    | 38 B      | 13.86 MB    |
| parcel   | 3.0.0-alpha.5 |       1638.35 ± 239.14 ms | 1.6x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.13 MB    |
| rolldown | 1.6.0         |       2316.42 ± 478.91 ms | 2.2x       | 4.89 MB    | 1.32 MB    | not found | 12.72 MB    |
| rspack   | 2.3.7         |       3532.77 ± 620.04 ms | 3.4x       | 4.95 MB    | 1.32 MB    | not found | 12.24 MB    |
| esbuild  | 0.28.2        |       3762.18 ± 603.84 ms | 3.6x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.26 MB    |
| vite     | 8.4.5         |       4409.28 ± 743.43 ms | 4.2x       | 🏆 4.88 MB | 1.32 MB    | not found | 13.43 MB    |
| rsbuild  | 2.3.10        |       4712.73 ± 835.07 ms | 4.5x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.08 MB |


### Windows Latest (updated 2026-12-24)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.5.0         |    🏆 1707.84 ±  92.33 ms | 1.0x       | 4.95 MB    | 1.44 MB    | 38 B      | 14.28 MB    |
| parcel   | 3.0.0-alpha.5 |       2071.06 ±  70.98 ms | 1.2x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.68 MB    |
| rolldown | 1.6.0         |       2182.69 ±  34.04 ms | 1.3x       | 4.89 MB    | 1.32 MB    | not found | 13.14 MB    |
| esbuild  | 0.28.2        |       2879.10 ±  39.06 ms | 1.7x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.68 MB    |
| vite     | 8.4.5         |       2934.76 ± 172.11 ms | 1.7x       | 🏆 4.88 MB | 1.32 MB    | not found | 13.85 MB    |
| rspack   | 2.3.7         |       3690.82 ±  41.50 ms | 2.2x       | 4.95 MB    | 1.32 MB    | not found | 12.66 MB    |
| rsbuild  | 2.3.10        |       4798.34 ± 477.67 ms | 2.8x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.50 MB |


<!-- BENCHMARK_END -->

### Benchmark Results for `apps/react-dashboard`

<!-- REACT_DASHBOARD_BENCHMARK_START -->

### Ubuntu Latest (updated 2026-12-24)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.5.0         |     🏆 893.20 ±  49.13 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 355.21 KB | 33.29 MB    |
| rolldown | 1.6.0         |       1483.83 ±   9.03 ms | 1.7x       | 🏆 7.89 MB | 🏆 968.24 KB | 22.01 KB  | 🏆 31.00 MB |
| parcel   | 3.0.0-alpha.5 |       2138.55 ±   3.39 ms | 2.4x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.52 MB    |
| vite     | 8.4.5         |       2357.09 ±  79.46 ms | 2.6x       | 8.01 MB    | 1002.96 KB   | 22.64 KB  | 32.91 MB    |
| esbuild  | 0.28.2        |       2411.13 ±  56.42 ms | 2.7x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.89 MB    |
| rspack   | 2.3.7         |       3759.42 ±  37.71 ms | 4.2x       | 7.90 MB    | 984.42 KB    | 365.42 KB | 31.61 MB    |
| rsbuild  | 2.3.10        |       4503.95 ±  34.82 ms | 5.0x       | 8.16 MB    | 1000.16 KB   | 409.29 KB | 31.72 MB    |


### macOS Latest (updated 2026-12-24)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.5.0         |    🏆 1480.66 ± 324.51 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 355.21 KB | 33.29 MB    |
| rolldown | 1.6.0         |       1981.94 ± 325.19 ms | 1.3x       | 🏆 7.89 MB | 🏆 968.24 KB | 22.01 KB  | 🏆 31.00 MB |
| esbuild  | 0.28.2        |       3289.50 ± 774.65 ms | 2.2x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.89 MB    |
| parcel   | 3.0.0-alpha.5 |       4201.43 ± 856.30 ms | 2.8x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.52 MB    |
| vite     | 8.4.5         |      4919.39 ± 1373.58 ms | 3.3x       | 8.01 MB    | 1002.96 KB   | 22.64 KB  | 32.91 MB    |
| rspack   | 2.3.7         |       6347.36 ± 945.50 ms | 4.3x       | 7.90 MB    | 984.42 KB    | 365.42 KB | 31.61 MB    |
| rsbuild  | 2.3.10        |      8296.59 ± 1684.16 ms | 5.6x       | 8.16 MB    | 1000.16 KB   | 409.29 KB | 31.72 MB    |


### Windows Latest (updated 2026-12-24)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.5.0         |    🏆 1900.33 ±  28.33 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 355.21 KB | 33.33 MB    |
| rolldown | 1.6.0         |       3030.09 ± 289.54 ms | 1.6x       | 🏆 7.89 MB | 🏆 968.24 KB | 22.01 KB  | 🏆 31.00 MB |
| parcel   | 3.0.0-alpha.5 |       4049.66 ±  84.25 ms | 2.1x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.66 MB    |
| vite     | 8.4.5         |       4366.87 ±  26.51 ms | 2.3x       | 8.01 MB    | 1002.96 KB   | 22.70 KB  | 32.91 MB    |
| esbuild  | 0.28.2        |       4809.41 ± 561.81 ms | 2.5x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.94 MB    |
| rspack   | 2.3.7         |       6368.09 ± 607.53 ms | 3.4x       | 7.90 MB    | 984.40 KB    | 365.42 KB | 31.68 MB    |
| rsbuild  | 2.3.10        |       7680.91 ± 131.05 ms | 4.0x       | 8.16 MB    | 1000.09 KB   | 409.29 KB | 31.79 MB    |


<!-- REACT_DASHBOARD_BENCHMARK_END -->
