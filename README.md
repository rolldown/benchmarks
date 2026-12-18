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
| bun      | 1.4.5         |     🏆 931.78 ±  33.56 ms | 1.0x       | 4.95 MB    | 1.44 MB    | not found | 12.39 MB    |
| parcel   | 3.0.0-alpha.5 |       1176.67 ±  63.62 ms | 1.3x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.13 MB    |
| rolldown | 1.5.1         |       1735.73 ±  26.49 ms | 1.9x       | 4.90 MB    | 1.32 MB    | not found | 13.32 MB    |
| vite     | 8.4.4         |       2274.42 ±  95.88 ms | 2.4x       | 🏆 4.88 MB | 1.32 MB    | not found | 13.43 MB    |
| esbuild  | 0.28.2        |       2457.15 ±  28.56 ms | 2.6x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.26 MB    |
| rspack   | 2.3.7         |       3021.23 ±  42.50 ms | 3.2x       | 4.95 MB    | 1.32 MB    | not found | 12.24 MB    |
| rsbuild  | 2.3.10        |       3476.99 ±  31.64 ms | 3.7x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.08 MB |


### macOS Latest (updated 2026-12-18)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.4.5         |    🏆 1046.72 ± 138.06 ms | 1.0x       | 4.95 MB    | 1.44 MB    | not found | 12.39 MB    |
| parcel   | 3.0.0-alpha.5 |       1246.71 ± 281.82 ms | 1.2x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.13 MB    |
| rolldown | 1.5.1         |       1989.32 ± 452.90 ms | 1.9x       | 4.90 MB    | 1.32 MB    | not found | 13.32 MB    |
| esbuild  | 0.28.2        |       2846.15 ± 931.09 ms | 2.7x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.26 MB    |
| vite     | 8.4.4         |      3477.32 ± 1027.45 ms | 3.3x       | 🏆 4.88 MB | 1.32 MB    | not found | 13.43 MB    |
| rspack   | 2.3.7         |      4023.81 ± 1284.92 ms | 3.8x       | 4.95 MB    | 1.32 MB    | not found | 12.24 MB    |
| rsbuild  | 2.3.10        |       4227.90 ± 588.81 ms | 4.0x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.08 MB |


### Windows Latest (updated 2026-12-18)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.4.5         |    🏆 2126.77 ±  84.29 ms | 1.0x       | 4.95 MB    | 1.44 MB    | not found | 12.82 MB    |
| parcel   | 3.0.0-alpha.5 |       2680.33 ±  66.22 ms | 1.3x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.68 MB    |
| rolldown | 1.5.1         |       3056.56 ± 416.34 ms | 1.4x       | 4.90 MB    | 1.32 MB    | not found | 13.74 MB    |
| vite     | 8.4.4         |       3433.17 ±  15.61 ms | 1.6x       | 🏆 4.88 MB | 1.32 MB    | not found | 13.85 MB    |
| esbuild  | 0.28.2        |       3508.44 ±  75.81 ms | 1.6x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.68 MB    |
| rsbuild  | 2.3.10        |       5464.23 ± 387.90 ms | 2.6x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.50 MB |
| rspack   | 2.3.7         |       5924.51 ± 387.83 ms | 2.8x       | 4.95 MB    | 1.32 MB    | not found | 12.66 MB    |


<!-- BENCHMARK_END -->

### Benchmark Results for `apps/react-dashboard`

<!-- REACT_DASHBOARD_BENCHMARK_START -->

### Ubuntu Latest (updated 2026-12-18)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.4.5         |    🏆 1193.68 ±  58.65 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 362.45 KB | 🏆 29.37 MB |
| rolldown | 1.5.1         |       1987.49 ±  28.63 ms | 1.7x       | 8.01 MB    | 1001.27 KB   | 22.01 KB  | 32.81 MB    |
| parcel   | 3.0.0-alpha.5 |       3135.13 ±  20.93 ms | 2.6x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.52 MB    |
| vite     | 8.4.4         |       3146.71 ±  41.57 ms | 2.6x       | 8.01 MB    | 1002.96 KB   | 22.64 KB  | 32.91 MB    |
| esbuild  | 0.28.2        |       3260.83 ±  90.87 ms | 2.7x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.89 MB    |
| rspack   | 2.3.7         |       5327.96 ±  83.43 ms | 4.5x       | 🏆 7.90 MB | 🏆 984.42 KB | 365.42 KB | 31.61 MB    |
| rsbuild  | 2.3.10        |       6590.39 ±  93.51 ms | 5.5x       | 8.16 MB    | 1000.16 KB   | 409.29 KB | 31.72 MB    |


### macOS Latest (updated 2026-12-18)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.4.5         |    🏆 1689.77 ± 141.17 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 362.45 KB | 🏆 29.37 MB |
| rolldown | 1.5.1         |       2624.14 ± 370.76 ms | 1.6x       | 8.01 MB    | 1001.27 KB   | 22.01 KB  | 32.81 MB    |
| parcel   | 3.0.0-alpha.5 |       2986.35 ± 535.86 ms | 1.8x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.52 MB    |
| vite     | 8.4.4         |       4545.92 ± 874.22 ms | 2.7x       | 8.01 MB    | 1002.96 KB   | 22.64 KB  | 32.91 MB    |
| esbuild  | 0.28.2        |       4592.03 ± 635.88 ms | 2.7x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.89 MB    |
| rspack   | 2.3.7         |      6734.28 ± 1282.69 ms | 4.0x       | 🏆 7.90 MB | 🏆 984.42 KB | 365.42 KB | 31.61 MB    |
| rsbuild  | 2.3.10        |       7955.20 ± 809.42 ms | 4.7x       | 8.16 MB    | 1000.16 KB   | 409.29 KB | 31.72 MB    |


### Windows Latest (updated 2026-12-18)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.4.5         |    🏆 2529.50 ±  46.49 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 362.45 KB | 🏆 29.36 MB |
| rolldown | 1.5.1         |       3592.76 ±  36.31 ms | 1.4x       | 8.01 MB    | 1001.27 KB   | 22.01 KB  | 32.81 MB    |
| esbuild  | 0.28.2        |       4994.01 ±  35.68 ms | 2.0x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.94 MB    |
| vite     | 8.4.4         |       5504.91 ±  38.91 ms | 2.2x       | 8.01 MB    | 1002.96 KB   | 22.70 KB  | 32.91 MB    |
| parcel   | 3.0.0-alpha.5 |       5511.06 ±  16.53 ms | 2.2x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.66 MB    |
| rspack   | 2.3.7         |       7606.16 ±  48.16 ms | 3.0x       | 🏆 7.90 MB | 🏆 984.40 KB | 365.42 KB | 31.68 MB    |
| rsbuild  | 2.3.10        |       9737.70 ± 596.84 ms | 3.8x       | 8.16 MB    | 1000.09 KB   | 409.29 KB | 31.79 MB    |


<!-- REACT_DASHBOARD_BENCHMARK_END -->
