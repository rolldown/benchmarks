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
| bun      | 1.4.5         |     🏆 929.48 ±  22.37 ms | 1.0x       | 4.95 MB    | 1.44 MB    | not found | 12.39 MB    |
| parcel   | 3.0.0-alpha.5 |       1180.88 ±  60.88 ms | 1.3x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.13 MB    |
| rolldown | 1.5.1         |       1643.72 ±  44.17 ms | 1.8x       | 4.90 MB    | 1.32 MB    | not found | 13.32 MB    |
| vite     | 8.4.4         |       2080.07 ±  26.78 ms | 2.2x       | 🏆 4.88 MB | 1.32 MB    | not found | 13.43 MB    |
| esbuild  | 0.28.2        |       2375.97 ±  34.39 ms | 2.6x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.26 MB    |
| rspack   | 2.3.7         |       2663.66 ±  37.27 ms | 2.9x       | 4.95 MB    | 1.32 MB    | not found | 12.24 MB    |
| rsbuild  | 2.3.10        |       3120.57 ±  58.49 ms | 3.4x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.08 MB |


### macOS Latest (updated 2026-12-18)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.4.5         |    🏆 1107.10 ± 133.93 ms | 1.0x       | 4.95 MB    | 1.44 MB    | not found | 12.39 MB    |
| parcel   | 3.0.0-alpha.5 |       1978.09 ± 407.85 ms | 1.8x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.13 MB    |
| rolldown | 1.5.1         |       3532.06 ± 646.63 ms | 3.2x       | 4.90 MB    | 1.32 MB    | not found | 13.32 MB    |
| esbuild  | 0.28.2        |       4132.34 ± 770.83 ms | 3.7x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.26 MB    |
| rsbuild  | 2.3.10        |       4250.97 ± 770.59 ms | 3.8x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.08 MB |
| rspack   | 2.3.7         |       4745.00 ± 737.88 ms | 4.3x       | 4.95 MB    | 1.32 MB    | not found | 12.24 MB    |
| vite     | 8.4.4         |      5412.90 ± 1458.62 ms | 4.9x       | 🏆 4.88 MB | 1.32 MB    | not found | 13.43 MB    |


### Windows Latest (updated 2026-12-18)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.4.5         |    🏆 2102.16 ±  83.37 ms | 1.0x       | 4.95 MB    | 1.44 MB    | not found | 12.82 MB    |
| parcel   | 3.0.0-alpha.5 |       2625.06 ±  21.36 ms | 1.2x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.68 MB    |
| rolldown | 1.5.1         |       2634.48 ±  29.97 ms | 1.3x       | 4.90 MB    | 1.32 MB    | not found | 13.74 MB    |
| esbuild  | 0.28.2        |       3426.80 ±  28.37 ms | 1.6x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.68 MB    |
| vite     | 8.4.4         |       3429.60 ±  46.94 ms | 1.6x       | 🏆 4.88 MB | 1.32 MB    | not found | 13.85 MB    |
| rspack   | 2.3.7         |       4642.77 ± 449.50 ms | 2.2x       | 4.95 MB    | 1.32 MB    | not found | 12.66 MB    |
| rsbuild  | 2.3.10        |       5190.64 ±  42.47 ms | 2.5x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.50 MB |


<!-- BENCHMARK_END -->

### Benchmark Results for `apps/react-dashboard`

<!-- REACT_DASHBOARD_BENCHMARK_START -->

### Ubuntu Latest (updated 2026-12-18)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.4.5         |    🏆 1227.22 ± 100.80 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 362.45 KB | 🏆 29.37 MB |
| rolldown | 1.5.1         |       1913.20 ±  14.03 ms | 1.6x       | 8.01 MB    | 1001.27 KB   | 22.01 KB  | 32.81 MB    |
| vite     | 8.4.4         |       3017.90 ±  47.74 ms | 2.5x       | 8.01 MB    | 1002.96 KB   | 22.64 KB  | 32.91 MB    |
| parcel   | 3.0.0-alpha.5 |       3181.85 ±   8.32 ms | 2.6x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.52 MB    |
| esbuild  | 0.28.2        |       3269.96 ±  91.91 ms | 2.7x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.89 MB    |
| rspack   | 2.3.7         |       5104.89 ±  42.57 ms | 4.2x       | 🏆 7.90 MB | 🏆 984.42 KB | 365.42 KB | 31.61 MB    |
| rsbuild  | 2.3.10        |       6074.48 ±  50.86 ms | 4.9x       | 8.16 MB    | 1000.16 KB   | 409.29 KB | 31.72 MB    |


### macOS Latest (updated 2026-12-18)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.4.5         |    🏆 2787.63 ± 461.70 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 362.45 KB | 🏆 29.37 MB |
| rolldown | 1.5.1         |       3051.69 ± 922.17 ms | 1.1x       | 8.01 MB    | 1001.27 KB   | 22.01 KB  | 32.81 MB    |
| parcel   | 3.0.0-alpha.5 |       3428.45 ± 689.30 ms | 1.2x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.52 MB    |
| vite     | 8.4.4         |       5453.02 ± 778.15 ms | 2.0x       | 8.01 MB    | 1002.96 KB   | 22.64 KB  | 32.91 MB    |
| esbuild  | 0.28.2        |      5923.12 ± 1364.39 ms | 2.1x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.89 MB    |
| rspack   | 2.3.7         |      6212.28 ± 1395.94 ms | 2.2x       | 🏆 7.90 MB | 🏆 984.42 KB | 365.42 KB | 31.61 MB    |
| rsbuild  | 2.3.10        |     11718.31 ± 2693.77 ms | 4.2x       | 8.16 MB    | 1000.16 KB   | 409.29 KB | 31.72 MB    |


### Windows Latest (updated 2026-12-18)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.4.5         |    🏆 2455.49 ±  17.32 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 362.45 KB | 🏆 29.36 MB |
| rolldown | 1.5.1         |       3736.83 ± 400.06 ms | 1.5x       | 8.01 MB    | 1001.27 KB   | 22.01 KB  | 32.81 MB    |
| esbuild  | 0.28.2        |       4910.89 ±  34.27 ms | 2.0x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.94 MB    |
| vite     | 8.4.4         |       5433.00 ±  39.45 ms | 2.2x       | 8.01 MB    | 1002.96 KB   | 22.70 KB  | 32.91 MB    |
| parcel   | 3.0.0-alpha.5 |       5457.32 ±  18.20 ms | 2.2x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.66 MB    |
| rspack   | 2.3.7         |      8887.71 ± 1510.60 ms | 3.6x       | 🏆 7.90 MB | 🏆 984.40 KB | 365.42 KB | 31.68 MB    |
| rsbuild  | 2.3.10        |     10748.70 ± 1907.65 ms | 4.4x       | 8.16 MB    | 1000.09 KB   | 409.29 KB | 31.79 MB    |


<!-- REACT_DASHBOARD_BENCHMARK_END -->
