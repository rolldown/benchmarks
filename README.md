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

### Ubuntu Latest (updated 2026-12-21)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.5.0         |     🏆 783.68 ±  24.59 ms | 1.0x       | 4.95 MB    | 1.44 MB    | 38 B      | 13.86 MB    |
| parcel   | 3.0.0-alpha.5 |       1122.41 ±  43.97 ms | 1.4x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.13 MB    |
| rolldown | 1.5.1         |       1356.41 ±  31.76 ms | 1.7x       | 4.90 MB    | 1.32 MB    | not found | 13.32 MB    |
| vite     | 8.4.4         |       1817.87 ±  35.89 ms | 2.3x       | 🏆 4.88 MB | 1.32 MB    | not found | 13.43 MB    |
| esbuild  | 0.28.2        |       2146.52 ±  50.69 ms | 2.7x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.26 MB    |
| rspack   | 2.3.7         |       2824.54 ±  52.06 ms | 3.6x       | 4.95 MB    | 1.32 MB    | not found | 12.24 MB    |
| rsbuild  | 2.3.10        |       3232.75 ±  73.28 ms | 4.1x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.08 MB |


### macOS Latest (updated 2026-12-21)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.5.0         |     🏆 637.13 ±  42.86 ms | 1.0x       | 4.95 MB    | 1.44 MB    | 38 B      | 13.86 MB    |
| parcel   | 3.0.0-alpha.5 |       1053.40 ±  92.32 ms | 1.7x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.13 MB    |
| rolldown | 1.5.1         |       1442.85 ± 200.10 ms | 2.3x       | 4.90 MB    | 1.32 MB    | not found | 13.32 MB    |
| vite     | 8.4.4         |       1688.70 ± 291.20 ms | 2.7x       | 🏆 4.88 MB | 1.32 MB    | not found | 13.43 MB    |
| esbuild  | 0.28.2        |       1918.76 ± 146.90 ms | 3.0x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.26 MB    |
| rspack   | 2.3.7         |       2093.83 ± 247.39 ms | 3.3x       | 4.95 MB    | 1.32 MB    | not found | 12.24 MB    |
| rsbuild  | 2.3.10        |       2488.79 ± 238.54 ms | 3.9x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.08 MB |


### Windows Latest (updated 2026-12-21)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.5.0         |    🏆 2599.84 ± 220.31 ms | 1.0x       | 4.95 MB    | 1.44 MB    | 38 B      | 14.28 MB    |
| parcel   | 3.0.0-alpha.5 |       2700.22 ± 143.10 ms | 1.0x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.68 MB    |
| rolldown | 1.5.1         |       2714.62 ±  32.75 ms | 1.0x       | 4.90 MB    | 1.32 MB    | not found | 13.74 MB    |
| vite     | 8.4.4         |       3487.40 ±  25.53 ms | 1.3x       | 🏆 4.88 MB | 1.32 MB    | not found | 13.85 MB    |
| esbuild  | 0.28.2        |       3897.01 ± 431.04 ms | 1.5x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.68 MB    |
| rspack   | 2.3.7         |       4498.98 ±  59.78 ms | 1.7x       | 4.95 MB    | 1.32 MB    | not found | 12.66 MB    |
| rsbuild  | 2.3.10        |       5345.15 ±  60.22 ms | 2.1x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.50 MB |


<!-- BENCHMARK_END -->

### Benchmark Results for `apps/react-dashboard`

<!-- REACT_DASHBOARD_BENCHMARK_START -->

### Ubuntu Latest (updated 2026-12-21)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.5.0         |    🏆 1102.82 ±  59.17 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 355.21 KB | 33.29 MB    |
| rolldown | 1.5.1         |       1712.30 ±   9.87 ms | 1.6x       | 8.01 MB    | 1001.27 KB   | 22.01 KB  | 32.81 MB    |
| parcel   | 3.0.0-alpha.5 |       2623.20 ±   7.74 ms | 2.4x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.52 MB    |
| vite     | 8.4.4         |       2695.48 ±  30.22 ms | 2.4x       | 8.01 MB    | 1002.96 KB   | 22.64 KB  | 32.91 MB    |
| esbuild  | 0.28.2        |       2994.31 ±  77.54 ms | 2.7x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.89 MB    |
| rspack   | 2.3.7         |       4376.64 ±  56.87 ms | 4.0x       | 🏆 7.90 MB | 🏆 984.42 KB | 365.42 KB | 🏆 31.61 MB |
| rsbuild  | 2.3.10        |       5192.33 ±  59.31 ms | 4.7x       | 8.16 MB    | 1000.16 KB   | 409.29 KB | 31.72 MB    |


### macOS Latest (updated 2026-12-21)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.5.0         |     🏆 897.35 ±  82.15 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 355.21 KB | 33.29 MB    |
| rolldown | 1.5.1         |       2111.36 ± 271.60 ms | 2.4x       | 8.01 MB    | 1001.27 KB   | 22.01 KB  | 32.81 MB    |
| parcel   | 3.0.0-alpha.5 |       2303.57 ± 229.56 ms | 2.6x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.52 MB    |
| esbuild  | 0.28.2        |       2398.17 ± 460.00 ms | 2.7x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.89 MB    |
| vite     | 8.4.4         |       2708.04 ± 297.60 ms | 3.0x       | 8.01 MB    | 1002.96 KB   | 22.64 KB  | 32.91 MB    |
| rspack   | 2.3.7         |       4340.17 ± 778.52 ms | 4.8x       | 🏆 7.90 MB | 🏆 984.42 KB | 365.42 KB | 🏆 31.61 MB |
| rsbuild  | 2.3.10        |       5004.31 ± 447.11 ms | 5.6x       | 8.16 MB    | 1000.16 KB   | 409.29 KB | 31.72 MB    |


### Windows Latest (updated 2026-12-21)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.5.0         |    🏆 2392.01 ±  22.37 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 355.21 KB | 33.33 MB    |
| rolldown | 1.5.1         |       3665.78 ±  62.05 ms | 1.5x       | 8.01 MB    | 1001.27 KB   | 22.01 KB  | 32.81 MB    |
| esbuild  | 0.28.2        |       5090.11 ± 280.93 ms | 2.1x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.94 MB    |
| parcel   | 3.0.0-alpha.5 |       5487.03 ±  45.41 ms | 2.3x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.66 MB    |
| vite     | 8.4.4         |       5645.14 ± 380.56 ms | 2.4x       | 8.01 MB    | 1002.96 KB   | 22.70 KB  | 32.91 MB    |
| rspack   | 2.3.7         |       8055.60 ± 569.48 ms | 3.4x       | 🏆 7.90 MB | 🏆 984.40 KB | 365.42 KB | 🏆 31.68 MB |
| rsbuild  | 2.3.10        |       9659.16 ±  98.08 ms | 4.0x       | 8.16 MB    | 1000.09 KB   | 409.29 KB | 31.79 MB    |


<!-- REACT_DASHBOARD_BENCHMARK_END -->
