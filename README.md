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

### Ubuntu Latest (updated 2026-12-31)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.5.0         |     🏆 898.26 ±   7.25 ms | 1.0x       | 4.95 MB    | 1.44 MB    | 38 B      | 13.87 MB    |
| parcel   | 3.0.0-alpha.5 |       1397.10 ±  92.05 ms | 1.6x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.14 MB    |
| rolldown | 1.6.0         |       1626.64 ±  16.23 ms | 1.8x       | 4.89 MB    | 1.32 MB    | not found | 12.73 MB    |
| vite     | 8.4.6         |       2186.47 ±  23.34 ms | 2.4x       | 🏆 4.88 MB | 1.32 MB    | not found | 12.81 MB    |
| esbuild  | 0.28.2        |       2534.43 ±  31.37 ms | 2.8x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.26 MB    |
| rspack   | 2.3.7         |       3219.07 ±  27.84 ms | 3.6x       | 4.95 MB    | 1.32 MB    | not found | 12.25 MB    |
| rsbuild  | 2.3.10        |       3690.94 ±  31.31 ms | 4.1x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.08 MB |


### macOS Latest (updated 2026-12-31)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.5.0         |     🏆 878.64 ±  32.82 ms | 1.0x       | 4.95 MB    | 1.44 MB    | 38 B      | 13.87 MB    |
| parcel   | 3.0.0-alpha.5 |       1403.74 ± 298.06 ms | 1.6x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.14 MB    |
| rolldown | 1.6.0         |       2364.19 ± 342.72 ms | 2.7x       | 4.89 MB    | 1.32 MB    | not found | 12.73 MB    |
| esbuild  | 0.28.2        |       2952.70 ± 301.34 ms | 3.4x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.26 MB    |
| vite     | 8.4.6         |       2991.49 ± 413.09 ms | 3.4x       | 🏆 4.88 MB | 1.32 MB    | not found | 12.81 MB    |
| rspack   | 2.3.7         |       3987.78 ± 856.96 ms | 4.5x       | 4.95 MB    | 1.32 MB    | not found | 12.25 MB    |
| rsbuild  | 2.3.10        |       4036.75 ± 402.26 ms | 4.6x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.08 MB |


### Windows Latest (updated 2026-12-31)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.5.0         |    🏆 2138.06 ±  92.93 ms | 1.0x       | 4.95 MB    | 1.44 MB    | 38 B      | 14.29 MB    |
| rolldown | 1.6.0         |       2648.36 ±  59.45 ms | 1.2x       | 4.89 MB    | 1.32 MB    | not found | 13.15 MB    |
| parcel   | 3.0.0-alpha.5 |       2718.54 ±  80.17 ms | 1.3x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.69 MB    |
| vite     | 8.4.6         |       3479.08 ±  62.55 ms | 1.6x       | 🏆 4.88 MB | 1.32 MB    | not found | 13.23 MB    |
| esbuild  | 0.28.2        |       3576.39 ±  44.10 ms | 1.7x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.69 MB    |
| rspack   | 2.3.7         |       4537.52 ± 123.44 ms | 2.1x       | 4.95 MB    | 1.32 MB    | not found | 12.67 MB    |
| rsbuild  | 2.3.10        |       5290.51 ± 124.70 ms | 2.5x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.50 MB |


<!-- BENCHMARK_END -->

### Benchmark Results for `apps/react-dashboard`

<!-- REACT_DASHBOARD_BENCHMARK_START -->

### Ubuntu Latest (updated 2026-12-31)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.5.0         |    🏆 1159.37 ±  21.88 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 355.21 KB | 33.29 MB    |
| rolldown | 1.6.0         |       2141.79 ±  29.29 ms | 1.8x       | 🏆 7.89 MB | 🏆 968.24 KB | 22.01 KB  | 🏆 31.00 MB |
| parcel   | 3.0.0-alpha.5 |       3330.40 ±  13.73 ms | 2.9x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.52 MB    |
| vite     | 8.4.6         |       3413.14 ±  35.88 ms | 2.9x       | 7.90 MB    | 970.01 KB    | 22.64 KB  | 31.04 MB    |
| esbuild  | 0.28.2        |       3488.07 ±  31.58 ms | 3.0x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.89 MB    |
| rspack   | 2.3.7         |       5387.93 ±  31.03 ms | 4.6x       | 7.90 MB    | 984.42 KB    | 365.42 KB | 31.61 MB    |
| rsbuild  | 2.3.10        |       6461.08 ±  84.53 ms | 5.6x       | 8.16 MB    | 1000.16 KB   | 409.29 KB | 31.72 MB    |


### macOS Latest (updated 2026-12-31)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.5.0         |    🏆 1936.22 ± 325.47 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 355.21 KB | 33.29 MB    |
| rolldown | 1.6.0         |       3127.68 ± 407.30 ms | 1.6x       | 🏆 7.89 MB | 🏆 968.24 KB | 22.01 KB  | 🏆 31.00 MB |
| parcel   | 3.0.0-alpha.5 |       3976.62 ± 544.26 ms | 2.1x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.52 MB    |
| vite     | 8.4.6         |       4209.82 ± 871.47 ms | 2.2x       | 7.90 MB    | 970.01 KB    | 22.64 KB  | 31.04 MB    |
| esbuild  | 0.28.2        |       4826.26 ± 510.04 ms | 2.5x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.89 MB    |
| rspack   | 2.3.7         |       7983.34 ± 701.86 ms | 4.1x       | 7.90 MB    | 984.42 KB    | 365.42 KB | 31.61 MB    |
| rsbuild  | 2.3.10        |      9640.81 ± 2185.31 ms | 5.0x       | 8.16 MB    | 1000.16 KB   | 409.29 KB | 31.72 MB    |


### Windows Latest (updated 2026-12-31)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.5.0         |    🏆 2472.15 ±  26.01 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 355.21 KB | 33.33 MB    |
| rolldown | 1.6.0         |       3645.61 ±  52.37 ms | 1.5x       | 🏆 7.89 MB | 🏆 968.24 KB | 22.01 KB  | 🏆 31.00 MB |
| esbuild  | 0.28.2        |       5075.00 ±  36.25 ms | 2.1x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.94 MB    |
| parcel   | 3.0.0-alpha.5 |       5583.25 ±  34.50 ms | 2.3x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.66 MB    |
| vite     | 8.4.6         |       5629.15 ±  52.84 ms | 2.3x       | 7.90 MB    | 970.03 KB    | 22.70 KB  | 31.04 MB    |
| rspack   | 2.3.7         |       8042.59 ±  91.79 ms | 3.3x       | 7.90 MB    | 984.40 KB    | 365.42 KB | 31.68 MB    |
| rsbuild  | 2.3.10        |      10196.51 ± 174.38 ms | 4.1x       | 8.16 MB    | 1000.09 KB   | 409.29 KB | 31.79 MB    |


<!-- REACT_DASHBOARD_BENCHMARK_END -->
