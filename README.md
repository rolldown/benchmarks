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

### Ubuntu Latest (updated 2026-12-26)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.5.0         |     🏆 837.06 ±  43.18 ms | 1.0x       | 4.95 MB    | 1.44 MB    | 38 B      | 13.86 MB    |
| parcel   | 3.0.0-alpha.5 |       1171.17 ±  63.82 ms | 1.4x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.13 MB    |
| rolldown | 1.6.0         |       1638.27 ±  32.52 ms | 2.0x       | 4.89 MB    | 1.32 MB    | not found | 12.72 MB    |
| vite     | 8.4.5         |       2140.77 ±  26.12 ms | 2.6x       | 🏆 4.88 MB | 1.32 MB    | not found | 13.43 MB    |
| esbuild  | 0.28.2        |       2377.39 ±  29.06 ms | 2.8x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.26 MB    |
| rspack   | 2.3.7         |       2956.26 ±  43.88 ms | 3.5x       | 4.95 MB    | 1.32 MB    | not found | 12.24 MB    |
| rsbuild  | 2.3.10        |       3413.53 ±  75.98 ms | 4.1x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.08 MB |


### macOS Latest (updated 2026-12-26)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.5.0         |    🏆 1239.21 ± 184.40 ms | 1.0x       | 4.95 MB    | 1.44 MB    | 38 B      | 13.86 MB    |
| vite     | 8.4.5         |       1821.81 ± 158.17 ms | 1.5x       | 🏆 4.88 MB | 1.32 MB    | not found | 13.43 MB    |
| rolldown | 1.6.0         |       1913.57 ± 320.28 ms | 1.5x       | 4.89 MB    | 1.32 MB    | not found | 12.72 MB    |
| parcel   | 3.0.0-alpha.5 |       2013.28 ± 284.76 ms | 1.6x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.13 MB    |
| rspack   | 2.3.7         |       2069.15 ± 341.83 ms | 1.7x       | 4.95 MB    | 1.32 MB    | not found | 12.24 MB    |
| esbuild  | 0.28.2        |       2304.54 ± 662.74 ms | 1.9x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.26 MB    |
| rsbuild  | 2.3.10        |       2429.41 ± 393.23 ms | 2.0x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.08 MB |


### Windows Latest (updated 2026-12-26)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.5.0         |    🏆 1901.13 ±  93.81 ms | 1.0x       | 4.95 MB    | 1.44 MB    | 38 B      | 14.28 MB    |
| parcel   | 3.0.0-alpha.5 |       2222.76 ±  77.62 ms | 1.2x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.68 MB    |
| rolldown | 1.6.0         |       2583.54 ±  59.20 ms | 1.4x       | 4.89 MB    | 1.32 MB    | not found | 13.14 MB    |
| esbuild  | 0.28.2        |       3307.68 ±  45.31 ms | 1.7x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.68 MB    |
| vite     | 8.4.5         |       3488.17 ±  77.79 ms | 1.8x       | 🏆 4.88 MB | 1.32 MB    | not found | 13.85 MB    |
| rspack   | 2.3.7         |       4434.65 ± 476.37 ms | 2.3x       | 4.95 MB    | 1.32 MB    | not found | 12.66 MB    |
| rsbuild  | 2.3.10        |       4990.71 ± 165.30 ms | 2.6x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.50 MB |


<!-- BENCHMARK_END -->

### Benchmark Results for `apps/react-dashboard`

<!-- REACT_DASHBOARD_BENCHMARK_START -->

### Ubuntu Latest (updated 2026-12-26)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.5.0         |    🏆 1097.60 ±  40.92 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 355.21 KB | 33.29 MB    |
| rolldown | 1.6.0         |       2001.44 ±  21.18 ms | 1.8x       | 🏆 7.89 MB | 🏆 968.24 KB | 22.01 KB  | 🏆 31.00 MB |
| vite     | 8.4.5         |       3068.06 ±  28.35 ms | 2.8x       | 8.01 MB    | 1002.96 KB   | 22.64 KB  | 32.91 MB    |
| parcel   | 3.0.0-alpha.5 |       3152.84 ±  32.84 ms | 2.9x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.52 MB    |
| esbuild  | 0.28.2        |       3277.80 ±  51.04 ms | 3.0x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.89 MB    |
| rspack   | 2.3.7         |       5203.69 ±  35.15 ms | 4.7x       | 7.90 MB    | 984.42 KB    | 365.42 KB | 31.61 MB    |
| rsbuild  | 2.3.10        |       6335.00 ±  69.51 ms | 5.8x       | 8.16 MB    | 1000.16 KB   | 409.29 KB | 31.72 MB    |


### macOS Latest (updated 2026-12-26)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.5.0         |    🏆 1511.26 ± 143.54 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 355.21 KB | 33.29 MB    |
| rolldown | 1.6.0         |       2129.12 ± 246.33 ms | 1.4x       | 🏆 7.89 MB | 🏆 968.24 KB | 22.01 KB  | 🏆 31.00 MB |
| parcel   | 3.0.0-alpha.5 |       3519.40 ± 432.67 ms | 2.3x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.52 MB    |
| esbuild  | 0.28.2        |       3774.87 ± 516.46 ms | 2.5x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.89 MB    |
| vite     | 8.4.5         |      4875.76 ± 1371.91 ms | 3.2x       | 8.01 MB    | 1002.96 KB   | 22.64 KB  | 32.91 MB    |
| rspack   | 2.3.7         |       5475.29 ± 744.58 ms | 3.6x       | 7.90 MB    | 984.42 KB    | 365.42 KB | 31.61 MB    |
| rsbuild  | 2.3.10        |      9160.36 ± 1969.25 ms | 6.1x       | 8.16 MB    | 1000.16 KB   | 409.29 KB | 31.72 MB    |


### Windows Latest (updated 2026-12-26)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.5.0         |    🏆 2155.95 ±  50.45 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 355.21 KB | 33.33 MB    |
| rolldown | 1.6.0         |       3242.36 ±  67.58 ms | 1.5x       | 🏆 7.89 MB | 🏆 968.24 KB | 22.01 KB  | 🏆 31.00 MB |
| esbuild  | 0.28.2        |       4487.41 ±  32.82 ms | 2.1x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.94 MB    |
| parcel   | 3.0.0-alpha.5 |       5113.46 ± 370.87 ms | 2.4x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.66 MB    |
| vite     | 8.4.5         |       6214.49 ± 850.38 ms | 2.9x       | 8.01 MB    | 1002.96 KB   | 22.70 KB  | 32.91 MB    |
| rspack   | 2.3.7         |       7089.75 ± 115.65 ms | 3.3x       | 7.90 MB    | 984.40 KB    | 365.42 KB | 31.68 MB    |
| rsbuild  | 2.3.10        |     10097.49 ± 1811.38 ms | 4.7x       | 8.16 MB    | 1000.09 KB   | 409.29 KB | 31.79 MB    |


<!-- REACT_DASHBOARD_BENCHMARK_END -->
