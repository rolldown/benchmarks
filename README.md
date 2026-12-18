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

### Ubuntu Latest (updated 2026-12-18)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.4.5         |    🏆 1012.13 ±  12.21 ms | 1.0x       | 4.95 MB    | 1.44 MB    | not found | 12.39 MB    |
| parcel   | 3.0.0-alpha.5 |       1485.68 ±  85.69 ms | 1.5x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.13 MB    |
| rolldown | 1.5.1         |       1588.15 ±  12.41 ms | 1.6x       | 4.90 MB    | 1.32 MB    | not found | 13.32 MB    |
| vite     | 8.4.4         |       2216.03 ± 149.28 ms | 2.2x       | 🏆 4.88 MB | 1.32 MB    | not found | 13.43 MB    |
| esbuild  | 0.28.2        |       2534.53 ±  80.51 ms | 2.5x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.26 MB    |
| rspack   | 2.3.7         |       3236.14 ±  72.58 ms | 3.2x       | 4.95 MB    | 1.32 MB    | not found | 12.24 MB    |
| rsbuild  | 2.3.10        |       3683.92 ±  44.14 ms | 3.6x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.08 MB |


### macOS Latest (updated 2026-12-18)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.4.5         |    🏆 1102.74 ± 193.47 ms | 1.0x       | 4.95 MB    | 1.44 MB    | not found | 12.39 MB    |
| rolldown | 1.5.1         |       1806.07 ± 111.58 ms | 1.6x       | 4.90 MB    | 1.32 MB    | not found | 13.32 MB    |
| parcel   | 3.0.0-alpha.5 |       1825.10 ± 419.22 ms | 1.7x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.13 MB    |
| esbuild  | 0.28.2        |       2748.16 ± 261.07 ms | 2.5x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.26 MB    |
| vite     | 8.4.4         |       3044.23 ± 510.61 ms | 2.8x       | 🏆 4.88 MB | 1.32 MB    | not found | 13.43 MB    |
| rspack   | 2.3.7         |       3490.91 ± 419.28 ms | 3.2x       | 4.95 MB    | 1.32 MB    | not found | 12.24 MB    |
| rsbuild  | 2.3.10        |       3942.30 ± 380.59 ms | 3.6x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.08 MB |


### Windows Latest (updated 2026-12-18)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.4.5         |    🏆 1791.22 ±  25.44 ms | 1.0x       | 4.95 MB    | 1.44 MB    | not found | 12.82 MB    |
| parcel   | 3.0.0-alpha.5 |       2153.27 ±  78.87 ms | 1.2x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.68 MB    |
| rolldown | 1.5.1         |       2563.04 ±  40.69 ms | 1.4x       | 4.90 MB    | 1.32 MB    | not found | 13.74 MB    |
| esbuild  | 0.28.2        |       3239.46 ±  36.92 ms | 1.8x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.68 MB    |
| vite     | 8.4.4         |       3449.13 ± 187.91 ms | 1.9x       | 🏆 4.88 MB | 1.32 MB    | not found | 13.85 MB    |
| rspack   | 2.3.7         |       3884.05 ±  48.38 ms | 2.2x       | 4.95 MB    | 1.32 MB    | not found | 12.66 MB    |
| rsbuild  | 2.3.10        |       4941.49 ± 300.28 ms | 2.8x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.50 MB |


<!-- BENCHMARK_END -->

### Benchmark Results for `apps/react-dashboard`

<!-- REACT_DASHBOARD_BENCHMARK_START -->

### Ubuntu Latest (updated 2026-12-18)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.4.5         |    🏆 1282.36 ±  24.95 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 362.45 KB | 🏆 29.37 MB |
| rolldown | 1.5.1         |       2166.84 ±  93.38 ms | 1.7x       | 8.01 MB    | 1001.27 KB   | 22.01 KB  | 32.81 MB    |
| vite     | 8.4.4         |       3322.55 ±  42.89 ms | 2.6x       | 8.01 MB    | 1002.96 KB   | 22.64 KB  | 32.91 MB    |
| parcel   | 3.0.0-alpha.5 |       3484.23 ±  91.66 ms | 2.7x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.52 MB    |
| esbuild  | 0.28.2        |       3557.97 ±  44.76 ms | 2.8x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.89 MB    |
| rspack   | 2.3.7         |       5512.37 ± 154.14 ms | 4.3x       | 🏆 7.90 MB | 🏆 984.42 KB | 365.42 KB | 31.61 MB    |
| rsbuild  | 2.3.10        |       6598.23 ± 137.86 ms | 5.1x       | 8.16 MB    | 1000.16 KB   | 409.29 KB | 31.72 MB    |


### macOS Latest (updated 2026-12-18)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.4.5         |    🏆 1514.70 ± 146.12 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 362.45 KB | 🏆 29.37 MB |
| rolldown | 1.5.1         |       2392.92 ± 295.27 ms | 1.6x       | 8.01 MB    | 1001.27 KB   | 22.01 KB  | 32.81 MB    |
| parcel   | 3.0.0-alpha.5 |       3131.55 ± 320.94 ms | 2.1x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.52 MB    |
| esbuild  | 0.28.2        |       3660.24 ± 573.77 ms | 2.4x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.89 MB    |
| vite     | 8.4.4         |       4352.60 ± 490.30 ms | 2.9x       | 8.01 MB    | 1002.96 KB   | 22.64 KB  | 32.91 MB    |
| rspack   | 2.3.7         |      6100.39 ± 1038.15 ms | 4.0x       | 🏆 7.90 MB | 🏆 984.42 KB | 365.42 KB | 31.61 MB    |
| rsbuild  | 2.3.10        |      7100.56 ± 1315.99 ms | 4.7x       | 8.16 MB    | 1000.16 KB   | 409.29 KB | 31.72 MB    |


### Windows Latest (updated 2026-12-18)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.4.5         |    🏆 2232.49 ±  42.96 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 362.45 KB | 🏆 29.36 MB |
| rolldown | 1.5.1         |       3166.42 ±  44.86 ms | 1.4x       | 8.01 MB    | 1001.27 KB   | 22.01 KB  | 32.81 MB    |
| esbuild  | 0.28.2        |       4467.92 ± 105.57 ms | 2.0x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.94 MB    |
| parcel   | 3.0.0-alpha.5 |       5019.02 ± 360.23 ms | 2.2x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.66 MB    |
| vite     | 8.4.4         |       5652.35 ± 711.47 ms | 2.5x       | 8.01 MB    | 1002.96 KB   | 22.70 KB  | 32.91 MB    |
| rspack   | 2.3.7         |       6918.10 ±  49.75 ms | 3.1x       | 🏆 7.90 MB | 🏆 984.40 KB | 365.42 KB | 31.68 MB    |
| rsbuild  | 2.3.10        |     10448.98 ± 1606.66 ms | 4.7x       | 8.16 MB    | 1000.09 KB   | 409.29 KB | 31.79 MB    |


<!-- REACT_DASHBOARD_BENCHMARK_END -->
