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
| bun      | 1.4.5         |        777.70 ±  23.57 ms | 1.0x       | 4.95 MB | not found | 12.39 MB   |
| parcel   | 3.0.0-alpha.5 |        881.23 ±  72.27 ms | 1.1x       | 6.07 MB | 42 B      | 16.13 MB   |
| rolldown | 1.5.1         |       1444.91 ±  24.04 ms | 1.9x       | 4.90 MB | not found | 13.32 MB   |
| vite     | 8.4.4         |       1830.83 ±  54.37 ms | 2.4x       | 4.88 MB | not found | 13.43 MB   |
| esbuild  | 0.28.2        |       1964.36 ±  86.34 ms | 2.5x       | 5.68 MB | 38 B      | 14.26 MB   |
| rspack   | 2.3.7         |       2347.36 ± 134.63 ms | 3.0x       | 4.95 MB | not found | 12.24 MB   |
| rsbuild  | 2.3.10        |       2756.37 ± 114.03 ms | 3.5x       | 4.95 MB | not found | 12.08 MB   |


### macOS Latest (updated 2026-12-17)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS      | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | ------- | --------- | ---------- |
| bun      | 1.4.5         |       1385.52 ± 528.31 ms | 1.0x       | 4.95 MB | not found | 12.39 MB   |
| parcel   | 3.0.0-alpha.5 |       1723.16 ± 217.63 ms | 1.2x       | 6.07 MB | 42 B      | 16.13 MB   |
| rolldown | 1.5.1         |       3100.03 ± 461.09 ms | 2.2x       | 4.90 MB | not found | 13.32 MB   |
| vite     | 8.4.4         |       3414.77 ± 364.57 ms | 2.5x       | 4.88 MB | not found | 13.43 MB   |
| esbuild  | 0.28.2        |       3644.89 ± 482.18 ms | 2.6x       | 5.68 MB | 38 B      | 14.26 MB   |
| rspack   | 2.3.7         |       4293.99 ± 344.89 ms | 3.1x       | 4.95 MB | not found | 12.24 MB   |
| rsbuild  | 2.3.10        |       4537.39 ± 700.50 ms | 3.3x       | 4.95 MB | not found | 12.08 MB   |


### Windows Latest (updated 2026-12-17)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS      | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | ------- | --------- | ---------- |
| bun      | 1.4.5         |       1200.48 ±  54.66 ms | 1.0x       | 4.95 MB | not found | 12.82 MB   |
| parcel   | 3.0.0-alpha.5 |       1260.72 ±  34.50 ms | 1.1x       | 6.07 MB | 42 B      | 16.68 MB   |
| rolldown | 1.5.1         |       1754.78 ±  63.48 ms | 1.5x       | 4.90 MB | not found | 13.74 MB   |
| esbuild  | 0.28.2        |       2101.24 ±  95.38 ms | 1.8x       | 5.68 MB | 38 B      | 14.68 MB   |
| vite     | 8.4.4         |       2320.38 ±  64.79 ms | 1.9x       | 4.88 MB | not found | 13.85 MB   |
| rspack   | 2.3.7         |       3263.97 ± 123.81 ms | 2.7x       | 4.95 MB | not found | 12.66 MB   |
| rsbuild  | 2.3.10        |       3698.69 ± 136.35 ms | 3.1x       | 4.95 MB | not found | 12.50 MB   |


<!-- BENCHMARK_END -->

### Benchmark Results for `apps/react-dashboard`

<!-- REACT_DASHBOARD_BENCHMARK_START -->

### Ubuntu Latest (updated 2026-12-17)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS       | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | -------- | --------- | ---------- |
| bun      | 1.4.5         |       1009.34 ±  53.32 ms | 1.0x       | 8.01 MB  | 362.45 KB | 29.37 MB   |
| rolldown | 1.5.1         |       1684.52 ±  61.13 ms | 1.7x       | 8.01 MB  | 22.01 KB  | 32.81 MB   |
| parcel   | 3.0.0-alpha.5 |       2171.58 ±  14.19 ms | 2.2x       | 11.81 MB | 22.86 KB  | 39.52 MB   |
| vite     | 8.4.4         |       2499.75 ±  76.54 ms | 2.5x       | 8.01 MB  | 22.64 KB  | 32.91 MB   |
| esbuild  | 0.28.2        |       2564.52 ±  94.01 ms | 2.5x       | 8.99 MB  | 295.74 KB | 34.89 MB   |
| rspack   | 2.3.7         |       4100.12 ±  82.74 ms | 4.1x       | 7.90 MB  | 365.42 KB | 31.61 MB   |
| rsbuild  | 2.3.10        |       4806.85 ±  62.04 ms | 4.8x       | 8.16 MB  | 409.29 KB | 31.72 MB   |


### macOS Latest (updated 2026-12-17)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS       | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | -------- | --------- | ---------- |
| bun      | 1.4.5         |       1767.08 ± 134.71 ms | 1.0x       | 8.01 MB  | 362.45 KB | 29.37 MB   |
| rolldown | 1.5.1         |       2993.94 ± 426.15 ms | 1.7x       | 8.01 MB  | 22.01 KB  | 32.81 MB   |
| parcel   | 3.0.0-alpha.5 |       3422.94 ± 450.84 ms | 1.9x       | 11.81 MB | 22.86 KB  | 39.52 MB   |
| esbuild  | 0.28.2        |       4652.16 ± 532.34 ms | 2.6x       | 8.99 MB  | 295.74 KB | 34.89 MB   |
| vite     | 8.4.4         |       4663.63 ± 467.05 ms | 2.6x       | 8.01 MB  | 22.64 KB  | 32.91 MB   |
| rspack   | 2.3.7         |      7460.88 ± 1066.18 ms | 4.2x       | 7.90 MB  | 365.42 KB | 31.61 MB   |
| rsbuild  | 2.3.10        |      8683.72 ± 1098.97 ms | 4.9x       | 8.16 MB  | 409.29 KB | 31.72 MB   |


### Windows Latest (updated 2026-12-17)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS       | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | -------- | --------- | ---------- |
| bun      | 1.4.5         |       1849.77 ± 198.12 ms | 1.0x       | 8.01 MB  | 362.45 KB | 29.36 MB   |
| rolldown | 1.5.1         |       2309.90 ±  46.00 ms | 1.2x       | 8.01 MB  | 22.01 KB  | 32.81 MB   |
| vite     | 8.4.4         |       3332.23 ± 104.74 ms | 1.8x       | 8.01 MB  | 22.70 KB  | 32.91 MB   |
| esbuild  | 0.28.2        |       3422.97 ± 341.74 ms | 1.9x       | 8.99 MB  | 295.74 KB | 34.94 MB   |
| parcel   | 3.0.0-alpha.5 |       4153.53 ± 324.75 ms | 2.2x       | 11.81 MB | 22.86 KB  | 39.66 MB   |
| rspack   | 2.3.7         |       5045.96 ± 116.03 ms | 2.7x       | 7.90 MB  | 365.42 KB | 31.68 MB   |
| rsbuild  | 2.3.10        |       6302.98 ± 133.48 ms | 3.4x       | 8.16 MB  | 409.29 KB | 31.79 MB   |


<!-- REACT_DASHBOARD_BENCHMARK_END -->
