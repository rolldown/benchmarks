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

### Ubuntu Latest (updated 2026-12-14)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS      | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | ------- | --------- | ---------- |
| bun      | 1.4.5         |        930.42 ±  45.20 ms | 1.0x       | 4.95 MB | not found | 12.39 MB   |
| parcel   | 3.0.0-alpha.5 |       1177.84 ±  53.18 ms | 1.3x       | 6.07 MB | 42 B      | 16.13 MB   |
| rolldown | 1.4.0         |       1817.02 ±  32.11 ms | 2.0x       | 5.00 MB | not found | 13.60 MB   |
| vite     | 8.4.1         |       2216.71 ±  24.62 ms | 2.4x       | 4.98 MB | not found | 13.77 MB   |
| esbuild  | 0.28.2        |       2479.21 ±  49.99 ms | 2.7x       | 5.68 MB | 38 B      | 14.26 MB   |
| rspack   | 2.3.5         |       3932.33 ±  50.88 ms | 4.2x       | 4.95 MB | not found | 12.24 MB   |
| rsbuild  | 2.3.7         |       4161.51 ±  59.71 ms | 4.5x       | 4.95 MB | not found | 12.08 MB   |


### macOS Latest (updated 2026-12-14)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS      | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | ------- | --------- | ---------- |
| bun      | 1.4.5         |        899.65 ± 248.09 ms | 1.0x       | 4.95 MB | not found | 12.39 MB   |
| parcel   | 3.0.0-alpha.5 |       1141.08 ± 252.13 ms | 1.3x       | 6.07 MB | 42 B      | 16.13 MB   |
| rolldown | 1.4.0         |       1856.78 ± 396.61 ms | 2.1x       | 5.00 MB | not found | 13.60 MB   |
| vite     | 8.4.1         |       1949.24 ± 491.02 ms | 2.2x       | 4.98 MB | not found | 13.77 MB   |
| esbuild  | 0.28.2        |       2631.71 ± 437.36 ms | 2.9x       | 5.68 MB | 38 B      | 14.26 MB   |
| rsbuild  | 2.3.7         |       4377.28 ± 981.94 ms | 4.9x       | 4.95 MB | not found | 12.08 MB   |
| rspack   | 2.3.5         |      4603.49 ± 1012.27 ms | 5.1x       | 4.95 MB | not found | 12.24 MB   |


### Windows Latest (updated 2026-12-14)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS      | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | ------- | --------- | ---------- |
| bun      | 1.4.5         |       1930.15 ± 108.35 ms | 1.0x       | 4.95 MB | not found | 12.82 MB   |
| parcel   | 3.0.0-alpha.5 |       2231.55 ±  79.39 ms | 1.2x       | 6.07 MB | 42 B      | 16.68 MB   |
| rolldown | 1.4.0         |       3207.19 ± 149.22 ms | 1.7x       | 5.00 MB | not found | 14.02 MB   |
| esbuild  | 0.28.2        |       3494.79 ± 261.21 ms | 1.8x       | 5.68 MB | 38 B      | 14.68 MB   |
| vite     | 8.4.1         |       3879.95 ±  25.36 ms | 2.0x       | 4.98 MB | not found | 14.19 MB   |
| rspack   | 2.3.5         |       5232.89 ±  34.78 ms | 2.7x       | 4.95 MB | not found | 12.66 MB   |
| rsbuild  | 2.3.7         |       5642.04 ±  35.53 ms | 2.9x       | 4.95 MB | not found | 12.50 MB   |


<!-- BENCHMARK_END -->

### Benchmark Results for `apps/react-dashboard`

<!-- REACT_DASHBOARD_BENCHMARK_START -->

### Ubuntu Latest (updated 2026-12-14)

| Tool    | Version       | Time (mean ± σ)           | Comparison | JS       | CSS       | Sourcemaps |
| ------- | ------------- | ------------------------: | ---------- | -------- | --------- | ---------- |
| bun     | 1.4.5         |       1316.14 ±  93.24 ms | 1.0x       | 8.01 MB  | 362.45 KB | 29.37 MB   |
| parcel  | 3.0.0-alpha.5 |       2690.55 ±  20.86 ms | 2.0x       | 11.81 MB | 22.86 KB  | 39.52 MB   |
| esbuild | 0.28.2        |       3077.80 ±  96.39 ms | 2.3x       | 8.99 MB  | 295.74 KB | 34.89 MB   |
| vite    | 8.4.1         |       3144.89 ±  36.55 ms | 2.4x       | 8.29 MB  | 22.64 KB  | 33.78 MB   |
| rspack  | 2.3.5         |       4990.89 ±  94.36 ms | 3.8x       | 7.98 MB  | 365.42 KB | 31.67 MB   |
| rsbuild | 2.3.7         |       5584.51 ± 115.09 ms | 4.2x       | 8.21 MB  | 409.29 KB | 31.78 MB   |


### macOS Latest (updated 2026-12-14)

| Tool    | Version       | Time (mean ± σ)           | Comparison | JS       | CSS       | Sourcemaps |
| ------- | ------------- | ------------------------: | ---------- | -------- | --------- | ---------- |
| bun     | 1.4.5         |       1878.92 ± 236.40 ms | 1.0x       | 8.01 MB  | 362.45 KB | 29.37 MB   |
| parcel  | 3.0.0-alpha.5 |      3818.86 ± 1013.24 ms | 2.0x       | 11.81 MB | 22.86 KB  | 39.52 MB   |
| esbuild | 0.28.2        |      4714.45 ± 1832.76 ms | 2.5x       | 8.99 MB  | 295.74 KB | 34.89 MB   |
| vite    | 8.4.1         |       5141.84 ± 888.68 ms | 2.7x       | 8.29 MB  | 22.64 KB  | 33.78 MB   |
| rspack  | 2.3.5         |       5341.11 ± 783.47 ms | 2.8x       | 7.98 MB  | 365.42 KB | 31.67 MB   |
| rsbuild | 2.3.7         |      6889.56 ± 1373.72 ms | 3.7x       | 8.21 MB  | 409.29 KB | 31.78 MB   |


### Windows Latest (updated 2026-12-14)

| Tool    | Version       | Time (mean ± σ)           | Comparison | JS       | CSS       | Sourcemaps |
| ------- | ------------- | ------------------------: | ---------- | -------- | --------- | ---------- |
| bun     | 1.4.5         |       2284.81 ±  23.94 ms | 1.0x       | 8.01 MB  | 362.45 KB | 29.36 MB   |
| esbuild | 0.28.2        |       4593.09 ± 169.70 ms | 2.0x       | 8.99 MB  | 295.74 KB | 34.94 MB   |
| parcel  | 3.0.0-alpha.5 |       4971.07 ±  21.95 ms | 2.2x       | 11.81 MB | 22.86 KB  | 39.66 MB   |
| vite    | 8.4.1         |       5618.13 ±  71.16 ms | 2.5x       | 8.29 MB  | 22.70 KB  | 33.77 MB   |
| rspack  | 2.3.5         |      9129.23 ± 1522.74 ms | 4.0x       | 7.98 MB  | 365.42 KB | 31.74 MB   |
| rsbuild | 2.3.7         |      9712.64 ± 1296.38 ms | 4.3x       | 8.21 MB  | 409.29 KB | 31.84 MB   |


<!-- REACT_DASHBOARD_BENCHMARK_END -->
