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

### Ubuntu Latest (updated 2026-12-27)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.5.0         |     🏆 991.08 ±  30.69 ms | 1.0x       | 4.95 MB    | 1.44 MB    | 38 B      | 13.87 MB    |
| parcel   | 3.0.0-alpha.5 |       1506.90 ±  94.49 ms | 1.5x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.14 MB    |
| rolldown | 1.6.0         |       1645.45 ±  19.04 ms | 1.7x       | 4.89 MB    | 1.32 MB    | not found | 12.73 MB    |
| vite     | 8.4.6         |       2277.27 ±  62.69 ms | 2.3x       | 🏆 4.88 MB | 1.32 MB    | not found | 12.81 MB    |
| esbuild  | 0.28.2        |       2596.63 ±  66.63 ms | 2.6x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.26 MB    |
| rspack   | 2.3.7         |       3291.02 ±  61.95 ms | 3.3x       | 4.95 MB    | 1.32 MB    | not found | 12.25 MB    |
| rsbuild  | 2.3.10        |       3741.48 ±  35.36 ms | 3.8x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.08 MB |


### macOS Latest (updated 2026-12-27)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.5.0         |     🏆 968.98 ± 320.56 ms | 1.0x       | 4.95 MB    | 1.44 MB    | 38 B      | 13.87 MB    |
| parcel   | 3.0.0-alpha.5 |       1157.14 ± 214.37 ms | 1.2x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.14 MB    |
| rolldown | 1.6.0         |       1431.24 ± 144.30 ms | 1.5x       | 4.89 MB    | 1.32 MB    | not found | 12.73 MB    |
| esbuild  | 0.28.2        |       2377.03 ± 371.22 ms | 2.5x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.26 MB    |
| vite     | 8.4.6         |       2409.96 ± 359.56 ms | 2.5x       | 🏆 4.88 MB | 1.32 MB    | not found | 12.81 MB    |
| rspack   | 2.3.7         |       3239.87 ± 820.71 ms | 3.3x       | 4.95 MB    | 1.32 MB    | not found | 12.25 MB    |
| rsbuild  | 2.3.10        |       3309.46 ± 422.55 ms | 3.4x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.08 MB |


### Windows Latest (updated 2026-12-27)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.5.0         |    🏆 1672.30 ±  33.62 ms | 1.0x       | 4.95 MB    | 1.44 MB    | 38 B      | 14.29 MB    |
| parcel   | 3.0.0-alpha.5 |       2080.75 ±  60.55 ms | 1.2x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.69 MB    |
| rolldown | 1.6.0         |       2230.92 ±  30.28 ms | 1.3x       | 4.89 MB    | 1.32 MB    | not found | 13.15 MB    |
| esbuild  | 0.28.2        |       2878.13 ±  48.38 ms | 1.7x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.69 MB    |
| vite     | 8.4.6         |       2903.16 ± 151.15 ms | 1.7x       | 🏆 4.88 MB | 1.32 MB    | not found | 13.23 MB    |
| rspack   | 2.3.7         |       3879.37 ±  43.34 ms | 2.3x       | 4.95 MB    | 1.32 MB    | not found | 12.67 MB    |
| rsbuild  | 2.3.10        |       4527.40 ±  71.47 ms | 2.7x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.50 MB |


<!-- BENCHMARK_END -->

### Benchmark Results for `apps/react-dashboard`

<!-- REACT_DASHBOARD_BENCHMARK_START -->

### Ubuntu Latest (updated 2026-12-27)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.5.0         |    🏆 1223.80 ±  21.44 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 355.21 KB | 33.29 MB    |
| rolldown | 1.6.0         |       2260.30 ±  72.24 ms | 1.8x       | 🏆 7.89 MB | 🏆 968.24 KB | 22.01 KB  | 🏆 31.00 MB |
| vite     | 8.4.6         |       3507.95 ±  46.64 ms | 2.9x       | 7.90 MB    | 970.01 KB    | 22.64 KB  | 31.04 MB    |
| parcel   | 3.0.0-alpha.5 |       3554.86 ±  93.15 ms | 2.9x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.52 MB    |
| esbuild  | 0.28.2        |       3596.12 ±  39.98 ms | 2.9x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.89 MB    |
| rspack   | 2.3.7         |       5647.41 ± 140.49 ms | 4.6x       | 7.90 MB    | 984.42 KB    | 365.42 KB | 31.61 MB    |
| rsbuild  | 2.3.10        |       6769.82 ± 162.17 ms | 5.5x       | 8.16 MB    | 1000.16 KB   | 409.29 KB | 31.72 MB    |


### macOS Latest (updated 2026-12-27)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.5.0         |    🏆 1224.13 ± 184.36 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 355.21 KB | 33.29 MB    |
| rolldown | 1.6.0         |       1704.44 ± 175.36 ms | 1.4x       | 🏆 7.89 MB | 🏆 968.24 KB | 22.01 KB  | 🏆 31.00 MB |
| esbuild  | 0.28.2        |       2956.96 ± 526.57 ms | 2.4x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.89 MB    |
| parcel   | 3.0.0-alpha.5 |       3015.24 ± 674.61 ms | 2.5x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.52 MB    |
| vite     | 8.4.6         |       4288.58 ± 296.09 ms | 3.5x       | 7.90 MB    | 970.01 KB    | 22.64 KB  | 31.04 MB    |
| rspack   | 2.3.7         |      4553.15 ± 1450.95 ms | 3.7x       | 7.90 MB    | 984.42 KB    | 365.42 KB | 31.61 MB    |
| rsbuild  | 2.3.10        |      8059.98 ± 2014.93 ms | 6.6x       | 8.16 MB    | 1000.16 KB   | 409.29 KB | 31.72 MB    |


### Windows Latest (updated 2026-12-27)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.5.0         |    🏆 1929.98 ±  52.32 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 355.21 KB | 33.33 MB    |
| rolldown | 1.6.0         |       2954.19 ± 146.63 ms | 1.5x       | 🏆 7.89 MB | 🏆 968.24 KB | 22.01 KB  | 🏆 31.00 MB |
| esbuild  | 0.28.2        |       3829.90 ±  43.04 ms | 2.0x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.94 MB    |
| parcel   | 3.0.0-alpha.5 |       4001.91 ±  24.06 ms | 2.1x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.66 MB    |
| vite     | 8.4.6         |       4421.57 ±  28.54 ms | 2.3x       | 7.90 MB    | 970.03 KB    | 22.70 KB  | 31.04 MB    |
| rspack   | 2.3.7         |      7322.72 ± 1024.57 ms | 3.8x       | 7.90 MB    | 984.40 KB    | 365.42 KB | 31.68 MB    |
| rsbuild  | 2.3.10        |       8238.27 ± 841.97 ms | 4.3x       | 8.16 MB    | 1000.09 KB   | 409.29 KB | 31.79 MB    |


<!-- REACT_DASHBOARD_BENCHMARK_END -->
