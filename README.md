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

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS      | JS (gzip) | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | ------- | --------- | --------- | ---------- |
| bun      | 1.4.5         |        680.69 ±  20.42 ms | 1.0x       | 4.95 MB | 1.44 MB   | not found | 12.39 MB   |
| parcel   | 3.0.0-alpha.5 |        851.43 ±  48.63 ms | 1.3x       | 6.07 MB | 1.24 MB   | 42 B      | 16.13 MB   |
| rolldown | 1.5.1         |       1367.17 ±  14.79 ms | 2.0x       | 4.90 MB | 1.32 MB   | not found | 13.32 MB   |
| vite     | 8.4.4         |       1699.58 ±  14.36 ms | 2.5x       | 4.88 MB | 1.32 MB   | not found | 13.43 MB   |
| esbuild  | 0.28.2        |       1796.30 ±  12.04 ms | 2.6x       | 5.68 MB | 1.58 MB   | 38 B      | 14.26 MB   |
| rspack   | 2.3.7         |       2121.97 ±  43.57 ms | 3.1x       | 4.95 MB | 1.32 MB   | not found | 12.24 MB   |
| rsbuild  | 2.3.10        |       2440.44 ±  60.09 ms | 3.6x       | 4.95 MB | 1.32 MB   | not found | 12.08 MB   |


### macOS Latest (updated 2026-12-18)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS      | JS (gzip) | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | ------- | --------- | --------- | ---------- |
| bun      | 1.4.5         |       1273.61 ± 318.58 ms | 1.0x       | 4.95 MB | 1.44 MB   | not found | 12.39 MB   |
| parcel   | 3.0.0-alpha.5 |       1449.91 ± 203.02 ms | 1.1x       | 6.07 MB | 1.24 MB   | 42 B      | 16.13 MB   |
| rolldown | 1.5.1         |       2411.26 ± 378.18 ms | 1.9x       | 4.90 MB | 1.32 MB   | not found | 13.32 MB   |
| vite     | 8.4.4         |       2996.56 ± 384.43 ms | 2.4x       | 4.88 MB | 1.32 MB   | not found | 13.43 MB   |
| esbuild  | 0.28.2        |       3013.02 ± 665.43 ms | 2.4x       | 5.68 MB | 1.58 MB   | 38 B      | 14.26 MB   |
| rspack   | 2.3.7         |       4024.86 ± 657.38 ms | 3.2x       | 4.95 MB | 1.32 MB   | not found | 12.24 MB   |
| rsbuild  | 2.3.10        |       4611.66 ± 725.02 ms | 3.6x       | 4.95 MB | 1.32 MB   | not found | 12.08 MB   |


### Windows Latest (updated 2026-12-18)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS      | JS (gzip) | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | ------- | --------- | --------- | ---------- |
| bun      | 1.4.5         |       1977.97 ± 152.05 ms | 1.0x       | 4.95 MB | 1.44 MB   | not found | 12.82 MB   |
| rolldown | 1.5.1         |       2200.98 ±  34.12 ms | 1.1x       | 4.90 MB | 1.32 MB   | not found | 13.74 MB   |
| parcel   | 3.0.0-alpha.5 |       2249.43 ± 220.29 ms | 1.1x       | 6.07 MB | 1.24 MB   | 42 B      | 16.68 MB   |
| esbuild  | 0.28.2        |       2753.01 ±  30.61 ms | 1.4x       | 5.68 MB | 1.58 MB   | 38 B      | 14.68 MB   |
| vite     | 8.4.4         |       2867.11 ±  17.42 ms | 1.4x       | 4.88 MB | 1.32 MB   | not found | 13.85 MB   |
| rspack   | 2.3.7         |       3776.68 ±  82.73 ms | 1.9x       | 4.95 MB | 1.32 MB   | not found | 12.66 MB   |
| rsbuild  | 2.3.10        |       4516.52 ±  26.63 ms | 2.3x       | 4.95 MB | 1.32 MB   | not found | 12.50 MB   |


<!-- BENCHMARK_END -->

### Benchmark Results for `apps/react-dashboard`

<!-- REACT_DASHBOARD_BENCHMARK_START -->

### Ubuntu Latest (updated 2026-12-18)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS       | JS (gzip)  | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | -------- | ---------- | --------- | ---------- |
| bun      | 1.4.5         |        880.35 ±  11.53 ms | 1.0x       | 8.01 MB  | 1.07 MB    | 362.45 KB | 29.37 MB   |
| rolldown | 1.5.1         |       1555.93 ±  12.15 ms | 1.8x       | 8.01 MB  | 1001.27 KB | 22.01 KB  | 32.81 MB   |
| parcel   | 3.0.0-alpha.5 |       2283.93 ±   9.51 ms | 2.6x       | 11.81 MB | 1.08 MB    | 22.86 KB  | 39.52 MB   |
| esbuild  | 0.28.2        |       2385.88 ±  38.11 ms | 2.7x       | 8.99 MB  | 1.33 MB    | 295.74 KB | 34.89 MB   |
| vite     | 8.4.4         |       2436.82 ±  28.86 ms | 2.8x       | 8.01 MB  | 1002.96 KB | 22.64 KB  | 32.91 MB   |
| rspack   | 2.3.7         |       4102.84 ±  42.88 ms | 4.7x       | 7.90 MB  | 984.42 KB  | 365.42 KB | 31.61 MB   |
| rsbuild  | 2.3.10        |       4936.57 ±  54.29 ms | 5.6x       | 8.16 MB  | 1000.16 KB | 409.29 KB | 31.72 MB   |


### macOS Latest (updated 2026-12-18)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS       | JS (gzip)  | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | -------- | ---------- | --------- | ---------- |
| bun      | 1.4.5         |       1629.72 ± 188.45 ms | 1.0x       | 8.01 MB  | 1.07 MB    | 362.45 KB | 29.37 MB   |
| parcel   | 3.0.0-alpha.5 |       2883.15 ± 647.36 ms | 1.8x       | 11.81 MB | 1.08 MB    | 22.86 KB  | 39.52 MB   |
| rolldown | 1.5.1         |       3199.15 ± 808.10 ms | 2.0x       | 8.01 MB  | 1001.27 KB | 22.01 KB  | 32.81 MB   |
| vite     | 8.4.4         |       3633.60 ± 830.13 ms | 2.2x       | 8.01 MB  | 1002.96 KB | 22.64 KB  | 32.91 MB   |
| esbuild  | 0.28.2        |       4479.25 ± 410.26 ms | 2.7x       | 8.99 MB  | 1.33 MB    | 295.74 KB | 34.89 MB   |
| rspack   | 2.3.7         |       5724.13 ± 898.18 ms | 3.5x       | 7.90 MB  | 984.42 KB  | 365.42 KB | 31.61 MB   |
| rsbuild  | 2.3.10        |       6540.69 ± 761.32 ms | 4.0x       | 8.16 MB  | 1000.16 KB | 409.29 KB | 31.72 MB   |


### Windows Latest (updated 2026-12-18)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS       | JS (gzip)  | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | -------- | ---------- | --------- | ---------- |
| bun      | 1.4.5         |       2075.91 ± 140.32 ms | 1.0x       | 8.01 MB  | 1.07 MB    | 362.45 KB | 29.36 MB   |
| rolldown | 1.5.1         |       2899.92 ±  26.70 ms | 1.4x       | 8.01 MB  | 1001.27 KB | 22.01 KB  | 32.81 MB   |
| esbuild  | 0.28.2        |       4051.23 ± 337.47 ms | 2.0x       | 8.99 MB  | 1.33 MB    | 295.74 KB | 34.94 MB   |
| parcel   | 3.0.0-alpha.5 |       4124.02 ±  33.78 ms | 2.0x       | 11.81 MB | 1.08 MB    | 22.86 KB  | 39.66 MB   |
| vite     | 8.4.4         |       4398.08 ± 185.25 ms | 2.1x       | 8.01 MB  | 1002.96 KB | 22.70 KB  | 32.91 MB   |
| rspack   | 2.3.7         |       5870.43 ±  61.60 ms | 2.8x       | 7.90 MB  | 984.40 KB  | 365.42 KB | 31.68 MB   |
| rsbuild  | 2.3.10        |       7416.75 ±  61.41 ms | 3.6x       | 8.16 MB  | 1000.09 KB | 409.29 KB | 31.79 MB   |


<!-- REACT_DASHBOARD_BENCHMARK_END -->
