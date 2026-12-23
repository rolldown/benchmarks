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

### Ubuntu Latest (updated 2026-12-23)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.5.0         |     🏆 969.51 ±  29.67 ms | 1.0x       | 4.95 MB    | 1.44 MB    | 38 B      | 13.86 MB    |
| parcel   | 3.0.0-alpha.5 |       1526.86 ± 135.16 ms | 1.6x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.13 MB    |
| rolldown | 1.5.1         |       1617.08 ±  13.43 ms | 1.7x       | 4.90 MB    | 1.32 MB    | not found | 13.32 MB    |
| vite     | 8.4.4         |       2163.56 ±  47.01 ms | 2.2x       | 🏆 4.88 MB | 1.32 MB    | not found | 13.43 MB    |
| esbuild  | 0.28.2        |       2515.64 ±  23.82 ms | 2.6x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.26 MB    |
| rspack   | 2.3.7         |       3201.77 ± 124.49 ms | 3.3x       | 4.95 MB    | 1.32 MB    | not found | 12.24 MB    |
| rsbuild  | 2.3.10        |       3656.78 ±  27.74 ms | 3.8x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.08 MB |


### macOS Latest (updated 2026-12-23)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.5.0         |    🏆 1049.08 ± 268.45 ms | 1.0x       | 4.95 MB    | 1.44 MB    | 38 B      | 13.86 MB    |
| parcel   | 3.0.0-alpha.5 |       1453.56 ± 183.73 ms | 1.4x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.13 MB    |
| rolldown | 1.5.1         |       1759.74 ± 244.00 ms | 1.7x       | 4.90 MB    | 1.32 MB    | not found | 13.32 MB    |
| vite     | 8.4.4         |       2596.06 ± 356.11 ms | 2.5x       | 🏆 4.88 MB | 1.32 MB    | not found | 13.43 MB    |
| rspack   | 2.3.7         |       3101.10 ± 351.36 ms | 3.0x       | 4.95 MB    | 1.32 MB    | not found | 12.24 MB    |
| esbuild  | 0.28.2        |       3641.01 ± 254.52 ms | 3.5x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.26 MB    |
| rsbuild  | 2.3.10        |       4015.51 ± 499.67 ms | 3.8x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.08 MB |


### Windows Latest (updated 2026-12-23)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.5.0         |    🏆 2141.31 ±  99.44 ms | 1.0x       | 4.95 MB    | 1.44 MB    | 38 B      | 14.28 MB    |
| rolldown | 1.5.1         |       2690.38 ±  26.54 ms | 1.3x       | 4.90 MB    | 1.32 MB    | not found | 13.74 MB    |
| parcel   | 3.0.0-alpha.5 |       2693.39 ±  75.62 ms | 1.3x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.68 MB    |
| vite     | 8.4.4         |       3504.08 ±  35.00 ms | 1.6x       | 🏆 4.88 MB | 1.32 MB    | not found | 13.85 MB    |
| esbuild  | 0.28.2        |       3568.04 ±  44.26 ms | 1.7x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.68 MB    |
| rspack   | 2.3.7         |       4476.96 ±  57.63 ms | 2.1x       | 4.95 MB    | 1.32 MB    | not found | 12.66 MB    |
| rsbuild  | 2.3.10        |       5387.51 ±  76.30 ms | 2.5x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.50 MB |


<!-- BENCHMARK_END -->

### Benchmark Results for `apps/react-dashboard`

<!-- REACT_DASHBOARD_BENCHMARK_START -->

### Ubuntu Latest (updated 2026-12-23)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.5.0         |    🏆 1208.76 ±  19.72 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 355.21 KB | 33.29 MB    |
| rolldown | 1.5.1         |       2175.93 ±  16.00 ms | 1.8x       | 8.01 MB    | 1001.27 KB   | 22.01 KB  | 32.81 MB    |
| vite     | 8.4.4         |       3398.29 ±  84.15 ms | 2.8x       | 8.01 MB    | 1002.96 KB   | 22.64 KB  | 32.91 MB    |
| parcel   | 3.0.0-alpha.5 |       3534.61 ±  91.29 ms | 2.9x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.52 MB    |
| esbuild  | 0.28.2        |       3581.83 ±  92.64 ms | 3.0x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.89 MB    |
| rspack   | 2.3.7         |       5504.70 ±  81.76 ms | 4.6x       | 🏆 7.90 MB | 🏆 984.42 KB | 365.42 KB | 🏆 31.61 MB |
| rsbuild  | 2.3.10        |       6605.19 ±  84.61 ms | 5.5x       | 8.16 MB    | 1000.16 KB   | 409.29 KB | 31.72 MB    |


### macOS Latest (updated 2026-12-23)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.5.0         |    🏆 1046.86 ± 168.81 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 355.21 KB | 33.29 MB    |
| rolldown | 1.5.1         |       1841.17 ± 173.11 ms | 1.8x       | 8.01 MB    | 1001.27 KB   | 22.01 KB  | 32.81 MB    |
| parcel   | 3.0.0-alpha.5 |       2759.11 ± 207.04 ms | 2.6x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.52 MB    |
| esbuild  | 0.28.2        |       3132.96 ± 426.87 ms | 3.0x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.89 MB    |
| vite     | 8.4.4         |       4243.86 ± 539.92 ms | 4.1x       | 8.01 MB    | 1002.96 KB   | 22.64 KB  | 32.91 MB    |
| rspack   | 2.3.7         |       4981.04 ± 892.26 ms | 4.8x       | 🏆 7.90 MB | 🏆 984.42 KB | 365.42 KB | 🏆 31.61 MB |
| rsbuild  | 2.3.10        |       6878.88 ± 999.53 ms | 6.6x       | 8.16 MB    | 1000.16 KB   | 409.29 KB | 31.72 MB    |


### Windows Latest (updated 2026-12-23)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.5.0         |    🏆 2412.21 ±  26.09 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 355.21 KB | 33.33 MB    |
| rolldown | 1.5.1         |       3653.32 ±  49.67 ms | 1.5x       | 8.01 MB    | 1001.27 KB   | 22.01 KB  | 32.81 MB    |
| esbuild  | 0.28.2        |       5030.60 ±  54.04 ms | 2.1x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.94 MB    |
| parcel   | 3.0.0-alpha.5 |       5544.10 ±  43.94 ms | 2.3x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.66 MB    |
| vite     | 8.4.4         |       5589.32 ±  87.58 ms | 2.3x       | 8.01 MB    | 1002.96 KB   | 22.70 KB  | 32.91 MB    |
| rspack   | 2.3.7         |      8815.83 ± 1588.19 ms | 3.7x       | 🏆 7.90 MB | 🏆 984.40 KB | 365.42 KB | 🏆 31.68 MB |
| rsbuild  | 2.3.10        |     10408.57 ± 1289.61 ms | 4.3x       | 8.16 MB    | 1000.09 KB   | 409.29 KB | 31.79 MB    |


<!-- REACT_DASHBOARD_BENCHMARK_END -->
