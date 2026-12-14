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

### Ubuntu Latest (updated 2026-12-14)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS      | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | ------- | --------- | ---------- |
| bun      | 1.4.5         |        869.57 ±  43.54 ms | 1.0x       | 4.95 MB | not found | 12.39 MB   |
| parcel   | 3.0.0-alpha.5 |       1098.07 ±  46.02 ms | 1.3x       | 6.07 MB | 42 B      | 16.13 MB   |
| rolldown | 1.4.0         |       1672.56 ±  25.05 ms | 1.9x       | 5.00 MB | not found | 13.60 MB   |
| vite     | 8.4.1         |       2027.47 ±  19.61 ms | 2.3x       | 4.98 MB | not found | 13.77 MB   |
| esbuild  | 0.28.2        |       2119.63 ±  36.73 ms | 2.4x       | 5.68 MB | 38 B      | 14.26 MB   |
| rspack   | 2.3.5         |       3349.80 ±  28.78 ms | 3.9x       | 4.95 MB | not found | 12.24 MB   |
| rsbuild  | 2.3.7         |       3617.22 ±  25.62 ms | 4.2x       | 4.95 MB | not found | 12.08 MB   |


### macOS Latest (updated 2026-12-14)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS      | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | ------- | --------- | ---------- |
| bun      | 1.4.5         |        904.52 ± 211.26 ms | 1.0x       | 4.95 MB | not found | 12.39 MB   |
| parcel   | 3.0.0-alpha.5 |       1752.27 ± 315.46 ms | 1.9x       | 6.07 MB | 42 B      | 16.13 MB   |
| rolldown | 1.4.0         |       2453.96 ± 417.45 ms | 2.7x       | 5.00 MB | not found | 13.60 MB   |
| vite     | 8.4.1         |       3179.46 ± 460.48 ms | 3.5x       | 4.98 MB | not found | 13.77 MB   |
| esbuild  | 0.28.2        |       3469.61 ± 645.80 ms | 3.8x       | 5.68 MB | 38 B      | 14.26 MB   |
| rspack   | 2.3.5         |       4295.95 ± 864.90 ms | 4.7x       | 4.95 MB | not found | 12.24 MB   |
| rsbuild  | 2.3.7         |      5472.05 ± 1289.80 ms | 6.0x       | 4.95 MB | not found | 12.08 MB   |


### Windows Latest (updated 2026-12-14)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS      | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | ------- | --------- | ---------- |
| bun      | 1.4.5         |       2265.95 ± 204.45 ms | 1.0x       | 4.95 MB | not found | 12.82 MB   |
| parcel   | 3.0.0-alpha.5 |       2738.01 ±  69.09 ms | 1.2x       | 6.07 MB | 42 B      | 16.68 MB   |
| rolldown | 1.4.0         |       3183.86 ±  33.89 ms | 1.4x       | 5.00 MB | not found | 14.02 MB   |
| esbuild  | 0.28.2        |       3613.33 ±  41.68 ms | 1.6x       | 5.68 MB | 38 B      | 14.68 MB   |
| vite     | 8.4.1         |       3951.71 ±  43.09 ms | 1.7x       | 4.98 MB | not found | 14.19 MB   |
| rspack   | 2.3.5         |       5577.69 ±  35.55 ms | 2.5x       | 4.95 MB | not found | 12.66 MB   |
| rsbuild  | 2.3.7         |       6024.32 ±  49.79 ms | 2.7x       | 4.95 MB | not found | 12.50 MB   |


<!-- BENCHMARK_END -->

### Benchmark Results for `apps/react-dashboard`

<!-- REACT_DASHBOARD_BENCHMARK_START -->

### Ubuntu Latest (updated 2026-12-14)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS       | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | -------- | --------- | ---------- |
| bun      | 1.4.5         |       1149.40 ±  36.61 ms | 1.0x       | 8.01 MB  | 362.45 KB | 29.37 MB   |
| rolldown | 1.4.0         |       2033.99 ±  18.79 ms | 1.8x       | 8.28 MB  | 22.01 KB  | 33.57 MB   |
| parcel   | 3.0.0-alpha.5 |       2613.28 ±  23.77 ms | 2.3x       | 11.81 MB | 22.86 KB  | 39.52 MB   |
| esbuild  | 0.28.2        |       2961.75 ±  73.47 ms | 2.6x       | 8.99 MB  | 295.74 KB | 34.89 MB   |
| vite     | 8.4.1         |       3009.92 ±  36.19 ms | 2.6x       | 8.29 MB  | 22.64 KB  | 33.78 MB   |
| rspack   | 2.3.5         |       4532.76 ±  76.83 ms | 3.9x       | 7.98 MB  | 365.42 KB | 31.67 MB   |
| rsbuild  | 2.3.7         |       5185.75 ±  36.25 ms | 4.5x       | 8.21 MB  | 409.29 KB | 31.78 MB   |


### macOS Latest (updated 2026-12-14)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS       | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | -------- | --------- | ---------- |
| bun      | 1.4.5         |       2018.14 ± 279.66 ms | 1.0x       | 8.01 MB  | 362.45 KB | 29.37 MB   |
| rolldown | 1.4.0         |       3665.65 ± 457.80 ms | 1.8x       | 8.28 MB  | 22.01 KB  | 33.57 MB   |
| parcel   | 3.0.0-alpha.5 |       3920.90 ± 482.58 ms | 1.9x       | 11.81 MB | 22.86 KB  | 39.52 MB   |
| vite     | 8.4.1         |       5381.43 ± 833.14 ms | 2.7x       | 8.29 MB  | 22.64 KB  | 33.78 MB   |
| esbuild  | 0.28.2        |       5472.46 ± 645.53 ms | 2.7x       | 8.99 MB  | 295.74 KB | 34.89 MB   |
| rspack   | 2.3.5         |       8156.15 ± 846.31 ms | 4.0x       | 7.98 MB  | 365.42 KB | 31.67 MB   |
| rsbuild  | 2.3.7         |      9899.91 ± 1586.38 ms | 4.9x       | 8.21 MB  | 409.29 KB | 31.78 MB   |


### Windows Latest (updated 2026-12-14)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS       | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | -------- | --------- | ---------- |
| bun      | 1.4.5         |       2583.79 ±  27.34 ms | 1.0x       | 8.01 MB  | 362.45 KB | 29.36 MB   |
| rolldown | 1.4.0         |       4161.91 ±  34.85 ms | 1.6x       | 8.28 MB  | 22.01 KB  | 33.56 MB   |
| esbuild  | 0.28.2        |       5260.07 ± 483.43 ms | 2.0x       | 8.99 MB  | 295.74 KB | 34.94 MB   |
| parcel   | 3.0.0-alpha.5 |       5698.34 ± 279.78 ms | 2.2x       | 11.81 MB | 22.86 KB  | 39.66 MB   |
| vite     | 8.4.1         |       7408.61 ± 599.96 ms | 2.9x       | 8.29 MB  | 22.70 KB  | 33.77 MB   |
| rspack   | 2.3.5         |       8340.59 ±  85.43 ms | 3.2x       | 7.98 MB  | 365.42 KB | 31.74 MB   |
| rsbuild  | 2.3.7         |     10802.65 ± 1748.81 ms | 4.2x       | 8.21 MB  | 409.29 KB | 31.84 MB   |


<!-- REACT_DASHBOARD_BENCHMARK_END -->
