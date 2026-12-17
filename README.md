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

### Ubuntu Latest (updated 2026-12-17)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS      | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | ------- | --------- | ---------- |
| bun      | 1.4.5         |        846.38 ±  29.83 ms | 1.0x       | 4.95 MB | not found | 12.39 MB   |
| parcel   | 3.0.0-alpha.5 |       1119.79 ±  59.47 ms | 1.3x       | 6.07 MB | 42 B      | 16.13 MB   |
| rolldown | 1.5.1         |       1384.05 ±  62.07 ms | 1.6x       | 4.90 MB | not found | 13.32 MB   |
| vite     | 8.4.4         |       1845.52 ± 114.89 ms | 2.2x       | 4.88 MB | not found | 13.43 MB   |
| esbuild  | 0.28.2        |       2127.58 ±  25.57 ms | 2.5x       | 5.68 MB | 38 B      | 14.26 MB   |
| rspack   | 2.3.7         |       2808.48 ±  21.48 ms | 3.3x       | 4.95 MB | not found | 12.24 MB   |
| rsbuild  | 2.3.10        |       3193.83 ±  39.99 ms | 3.8x       | 4.95 MB | not found | 12.08 MB   |


### macOS Latest (updated 2026-12-17)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS      | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | ------- | --------- | ---------- |
| bun      | 1.4.5         |       1266.32 ± 319.70 ms | 1.0x       | 4.95 MB | not found | 12.39 MB   |
| parcel   | 3.0.0-alpha.5 |       1576.58 ± 288.11 ms | 1.2x       | 6.07 MB | 42 B      | 16.13 MB   |
| rolldown | 1.5.1         |       2301.33 ± 485.73 ms | 1.8x       | 4.90 MB | not found | 13.32 MB   |
| rspack   | 2.3.7         |       3656.69 ± 927.89 ms | 2.9x       | 4.95 MB | not found | 12.24 MB   |
| esbuild  | 0.28.2        |       3708.43 ± 841.98 ms | 2.9x       | 5.68 MB | 38 B      | 14.26 MB   |
| vite     | 8.4.4         |       4408.23 ± 819.05 ms | 3.5x       | 4.88 MB | not found | 13.43 MB   |
| rsbuild  | 2.3.10        |       5219.57 ± 881.23 ms | 4.1x       | 4.95 MB | not found | 12.08 MB   |


### Windows Latest (updated 2026-12-17)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS      | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | ------- | --------- | ---------- |
| bun      | 1.4.5         |       2522.46 ± 183.04 ms | 1.0x       | 4.95 MB | not found | 12.82 MB   |
| rolldown | 1.5.1         |       2693.52 ±  86.50 ms | 1.1x       | 4.90 MB | not found | 13.74 MB   |
| parcel   | 3.0.0-alpha.5 |       2815.26 ± 279.21 ms | 1.1x       | 6.07 MB | 42 B      | 16.68 MB   |
| vite     | 8.4.4         |       3467.10 ±  42.24 ms | 1.4x       | 4.88 MB | not found | 13.85 MB   |
| esbuild  | 0.28.2        |       3801.95 ± 198.27 ms | 1.5x       | 5.68 MB | 38 B      | 14.68 MB   |
| rspack   | 2.3.7         |       4380.43 ± 388.11 ms | 1.7x       | 4.95 MB | not found | 12.66 MB   |
| rsbuild  | 2.3.10        |       4834.99 ±  51.81 ms | 1.9x       | 4.95 MB | not found | 12.50 MB   |


<!-- BENCHMARK_END -->

### Benchmark Results for `apps/react-dashboard`

<!-- REACT_DASHBOARD_BENCHMARK_START -->

### Ubuntu Latest (updated 2026-12-17)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS       | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | -------- | --------- | ---------- |
| bun      | 1.4.5         |       1204.63 ±  89.69 ms | 1.0x       | 8.01 MB  | 362.45 KB | 29.37 MB   |
| rolldown | 1.5.1         |       1743.22 ±  31.26 ms | 1.4x       | 8.01 MB  | 22.01 KB  | 32.81 MB   |
| parcel   | 3.0.0-alpha.5 |       2651.21 ±  34.31 ms | 2.2x       | 11.81 MB | 22.86 KB  | 39.52 MB   |
| vite     | 8.4.4         |       2749.66 ±  96.37 ms | 2.3x       | 8.01 MB  | 22.64 KB  | 32.91 MB   |
| esbuild  | 0.28.2        |       3004.44 ± 117.09 ms | 2.5x       | 8.99 MB  | 295.74 KB | 34.89 MB   |
| rspack   | 2.3.7         |       4406.04 ±  45.18 ms | 3.7x       | 7.90 MB  | 365.42 KB | 31.61 MB   |
| rsbuild  | 2.3.10        |       5211.15 ±  62.19 ms | 4.3x       | 8.16 MB  | 409.29 KB | 31.72 MB   |


### macOS Latest (updated 2026-12-17)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS       | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | -------- | --------- | ---------- |
| bun      | 1.4.5         |       2157.06 ± 237.33 ms | 1.0x       | 8.01 MB  | 362.45 KB | 29.37 MB   |
| rolldown | 1.5.1         |       3139.26 ± 387.12 ms | 1.5x       | 8.01 MB  | 22.01 KB  | 32.81 MB   |
| parcel   | 3.0.0-alpha.5 |       3776.71 ± 437.58 ms | 1.8x       | 11.81 MB | 22.86 KB  | 39.52 MB   |
| vite     | 8.4.4         |       4548.09 ± 677.10 ms | 2.1x       | 8.01 MB  | 22.64 KB  | 32.91 MB   |
| esbuild  | 0.28.2        |       5262.61 ± 650.89 ms | 2.4x       | 8.99 MB  | 295.74 KB | 34.89 MB   |
| rspack   | 2.3.7         |       7146.02 ± 573.01 ms | 3.3x       | 7.90 MB  | 365.42 KB | 31.61 MB   |
| rsbuild  | 2.3.10        |      9258.25 ± 2324.31 ms | 4.3x       | 8.16 MB  | 409.29 KB | 31.72 MB   |


### Windows Latest (updated 2026-12-17)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS       | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | -------- | --------- | ---------- |
| bun      | 1.4.5         |       2303.10 ±  24.07 ms | 1.0x       | 8.01 MB  | 362.45 KB | 29.36 MB   |
| rolldown | 1.5.1         |       3328.34 ±  59.92 ms | 1.4x       | 8.01 MB  | 22.01 KB  | 32.81 MB   |
| esbuild  | 0.28.2        |       4695.32 ± 236.29 ms | 2.0x       | 8.99 MB  | 295.74 KB | 34.94 MB   |
| parcel   | 3.0.0-alpha.5 |       5065.08 ±  31.73 ms | 2.2x       | 11.81 MB | 22.86 KB  | 39.66 MB   |
| vite     | 8.4.4         |       5143.06 ±  49.27 ms | 2.2x       | 8.01 MB  | 22.70 KB  | 32.91 MB   |
| rspack   | 2.3.7         |       7368.97 ± 423.95 ms | 3.2x       | 7.90 MB  | 365.42 KB | 31.68 MB   |
| rsbuild  | 2.3.10        |       8965.81 ± 107.55 ms | 3.9x       | 8.16 MB  | 409.29 KB | 31.79 MB   |


<!-- REACT_DASHBOARD_BENCHMARK_END -->
