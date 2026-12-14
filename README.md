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
| bun      | 1.4.5         |        703.63 ±   5.23 ms | 1.0x       | 4.95 MB | not found | 12.39 MB   |
| parcel   | 3.0.0-alpha.5 |        856.57 ±  28.66 ms | 1.2x       | 6.07 MB | 42 B      | 16.13 MB   |
| rolldown | 1.5.0         |       1424.57 ±  23.77 ms | 2.0x       | 5.00 MB | not found | 13.60 MB   |
| esbuild  | 0.28.2        |       1920.91 ±  18.73 ms | 2.7x       | 5.68 MB | 38 B      | 14.26 MB   |
| vite     | 8.4.2         |       2157.25 ±  15.95 ms | 3.1x       | 4.98 MB | not found | 13.77 MB   |
| rspack   | 2.3.7         |       2368.45 ±  41.38 ms | 3.4x       | 4.95 MB | not found | 12.24 MB   |
| rsbuild  | 2.3.10        |       2691.65 ±  35.03 ms | 3.8x       | 4.95 MB | not found | 12.08 MB   |


### macOS Latest (updated 2026-12-14)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS      | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | ------- | --------- | ---------- |
| bun      | 1.4.5         |       1239.02 ± 166.65 ms | 1.0x       | 4.95 MB | not found | 12.39 MB   |
| parcel   | 3.0.0-alpha.5 |       1806.60 ± 343.50 ms | 1.5x       | 6.07 MB | 42 B      | 16.13 MB   |
| rolldown | 1.5.0         |       2640.21 ± 414.29 ms | 2.1x       | 5.00 MB | not found | 13.60 MB   |
| esbuild  | 0.28.2        |       3787.11 ± 355.97 ms | 3.1x       | 5.68 MB | 38 B      | 14.26 MB   |
| vite     | 8.4.2         |       3846.01 ± 772.60 ms | 3.1x       | 4.98 MB | not found | 13.77 MB   |
| rspack   | 2.3.7         |       4211.93 ± 670.98 ms | 3.4x       | 4.95 MB | not found | 12.24 MB   |
| rsbuild  | 2.3.10        |      5488.11 ± 1002.38 ms | 4.4x       | 4.95 MB | not found | 12.08 MB   |


### Windows Latest (updated 2026-12-14)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS      | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | ------- | --------- | ---------- |
| bun      | 1.4.5         |       1778.52 ±  68.10 ms | 1.0x       | 4.95 MB | not found | 12.82 MB   |
| parcel   | 3.0.0-alpha.5 |       2109.87 ±  84.79 ms | 1.2x       | 6.07 MB | 42 B      | 16.68 MB   |
| rolldown | 1.5.0         |       2280.28 ±  27.00 ms | 1.3x       | 5.00 MB | not found | 14.02 MB   |
| esbuild  | 0.28.2        |       3021.29 ±  37.70 ms | 1.7x       | 5.68 MB | 38 B      | 14.68 MB   |
| vite     | 8.4.2         |       3349.70 ±  21.55 ms | 1.9x       | 4.98 MB | not found | 14.19 MB   |
| rspack   | 2.3.7         |       4067.10 ±  37.25 ms | 2.3x       | 4.95 MB | not found | 12.66 MB   |
| rsbuild  | 2.3.10        |       4806.67 ±  44.00 ms | 2.7x       | 4.95 MB | not found | 12.50 MB   |


<!-- BENCHMARK_END -->

### Benchmark Results for `apps/react-dashboard`

<!-- REACT_DASHBOARD_BENCHMARK_START -->

### Ubuntu Latest (updated 2026-12-14)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS       | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | -------- | --------- | ---------- |
| bun      | 1.4.5         |        872.18 ±  40.45 ms | 1.0x       | 8.01 MB  | 362.45 KB | 29.37 MB   |
| rolldown | 1.5.0         |       1440.25 ±   9.52 ms | 1.7x       | 8.28 MB  | 22.01 KB  | 33.57 MB   |
| parcel   | 3.0.0-alpha.5 |       2299.71 ±  70.10 ms | 2.6x       | 11.81 MB | 22.86 KB  | 39.52 MB   |
| esbuild  | 0.28.2        |       2317.85 ±  20.49 ms | 2.7x       | 8.99 MB  | 295.74 KB | 34.89 MB   |
| vite     | 8.4.2         |       2635.80 ±  19.33 ms | 3.0x       | 8.29 MB  | 22.64 KB  | 33.78 MB   |
| rspack   | 2.3.7         |       4002.40 ±  41.48 ms | 4.6x       | 7.90 MB  | 365.42 KB | 31.61 MB   |
| rsbuild  | 2.3.10        |       4884.18 ±  36.90 ms | 5.6x       | 8.16 MB  | 409.29 KB | 31.72 MB   |


### macOS Latest (updated 2026-12-14)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS       | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | -------- | --------- | ---------- |
| bun      | 1.4.5         |       2255.84 ± 356.85 ms | 1.0x       | 8.01 MB  | 362.45 KB | 29.37 MB   |
| rolldown | 1.5.0         |       3914.29 ± 539.16 ms | 1.7x       | 8.28 MB  | 22.01 KB  | 33.57 MB   |
| parcel   | 3.0.0-alpha.5 |       4164.35 ± 500.61 ms | 1.8x       | 11.81 MB | 22.86 KB  | 39.52 MB   |
| esbuild  | 0.28.2        |       4992.68 ± 653.97 ms | 2.2x       | 8.99 MB  | 295.74 KB | 34.89 MB   |
| vite     | 8.4.2         |      5340.00 ± 1781.55 ms | 2.4x       | 8.29 MB  | 22.64 KB  | 33.78 MB   |
| rspack   | 2.3.7         |      7518.63 ± 1973.22 ms | 3.3x       | 7.90 MB  | 365.42 KB | 31.61 MB   |
| rsbuild  | 2.3.10        |      9051.01 ± 2249.32 ms | 4.0x       | 8.16 MB  | 409.29 KB | 31.72 MB   |


### Windows Latest (updated 2026-12-14)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS       | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | -------- | --------- | ---------- |
| bun      | 1.4.5         |       2085.63 ±  20.98 ms | 1.0x       | 8.01 MB  | 362.45 KB | 29.36 MB   |
| rolldown | 1.5.0         |       2858.26 ±  45.98 ms | 1.4x       | 8.28 MB  | 22.01 KB  | 33.56 MB   |
| esbuild  | 0.28.2        |       3962.31 ±  35.13 ms | 1.9x       | 8.99 MB  | 295.74 KB | 34.94 MB   |
| parcel   | 3.0.0-alpha.5 |       4118.71 ±  29.65 ms | 2.0x       | 11.81 MB | 22.86 KB  | 39.66 MB   |
| vite     | 8.4.2         |       5155.26 ± 201.00 ms | 2.5x       | 8.29 MB  | 22.70 KB  | 33.78 MB   |
| rspack   | 2.3.7         |      7166.05 ± 1082.94 ms | 3.4x       | 7.90 MB  | 365.42 KB | 31.68 MB   |
| rsbuild  | 2.3.10        |      9422.73 ± 1299.32 ms | 4.5x       | 8.16 MB  | 409.29 KB | 31.79 MB   |


<!-- REACT_DASHBOARD_BENCHMARK_END -->
