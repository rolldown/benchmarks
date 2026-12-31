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
| bun      | 1.5.0         |     🏆 971.83 ±  29.34 ms | 1.0x       | 4.95 MB    | 1.44 MB    | 38 B      | 13.87 MB    |
| parcel   | 3.0.0-alpha.5 |       1486.07 ±  97.25 ms | 1.5x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.14 MB    |
| rolldown | 1.6.0         |       1596.42 ±  14.84 ms | 1.6x       | 4.89 MB    | 1.32 MB    | not found | 12.73 MB    |
| vite     | 8.4.6         |       2163.10 ±  22.02 ms | 2.2x       | 🏆 4.88 MB | 1.32 MB    | not found | 12.81 MB    |
| esbuild  | 0.28.2        |       2574.95 ±  50.29 ms | 2.6x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.26 MB    |
| rspack   | 2.3.7         |       3182.70 ±  80.99 ms | 3.3x       | 4.95 MB    | 1.32 MB    | not found | 12.25 MB    |
| rsbuild  | 2.3.10        |       3726.27 ±  66.21 ms | 3.8x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.08 MB |


### macOS Latest (updated 2026-12-31)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.5.0         |    🏆 1091.94 ± 283.77 ms | 1.0x       | 4.95 MB    | 1.44 MB    | 38 B      | 13.87 MB    |
| parcel   | 3.0.0-alpha.5 |       1719.86 ± 554.00 ms | 1.6x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.14 MB    |
| rolldown | 1.6.0         |       2116.42 ± 320.15 ms | 1.9x       | 4.89 MB    | 1.32 MB    | not found | 12.73 MB    |
| vite     | 8.4.6         |       2973.95 ± 219.20 ms | 2.7x       | 🏆 4.88 MB | 1.32 MB    | not found | 12.81 MB    |
| esbuild  | 0.28.2        |       3234.08 ± 414.25 ms | 3.0x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.26 MB    |
| rspack   | 2.3.7         |       3256.05 ± 414.40 ms | 3.0x       | 4.95 MB    | 1.32 MB    | not found | 12.25 MB    |
| rsbuild  | 2.3.10        |       4217.75 ± 625.48 ms | 3.9x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.08 MB |


### Windows Latest (updated 2026-12-31)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)  | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ---------- | --------- | ----------- |
| bun      | 1.5.0         |    🏆 1589.41 ±  80.88 ms | 1.0x       | 4.95 MB    | 1.44 MB    | 38 B      | 14.29 MB    |
| parcel   | 3.0.0-alpha.5 |       1940.38 ±  46.95 ms | 1.2x       | 6.07 MB    | 🏆 1.24 MB | 42 B      | 16.69 MB    |
| rolldown | 1.6.0         |       2087.43 ±  71.85 ms | 1.3x       | 4.89 MB    | 1.32 MB    | not found | 13.15 MB    |
| esbuild  | 0.28.2        |       2681.58 ±  34.45 ms | 1.7x       | 5.68 MB    | 1.58 MB    | 38 B      | 14.69 MB    |
| vite     | 8.4.6         |       2988.31 ± 363.86 ms | 1.9x       | 🏆 4.88 MB | 1.32 MB    | not found | 13.23 MB    |
| rspack   | 2.3.7         |       3806.72 ±  48.75 ms | 2.4x       | 4.95 MB    | 1.32 MB    | not found | 12.67 MB    |
| rsbuild  | 2.3.10        |       4458.65 ±  58.09 ms | 2.8x       | 4.95 MB    | 1.32 MB    | not found | 🏆 12.50 MB |


<!-- BENCHMARK_END -->

### Benchmark Results for `apps/react-dashboard`

<!-- REACT_DASHBOARD_BENCHMARK_START -->

### Ubuntu Latest (updated 2026-12-31)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.5.0         |    🏆 1207.50 ±  11.53 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 355.21 KB | 33.29 MB    |
| rolldown | 1.6.0         |       2265.49 ± 101.97 ms | 1.9x       | 🏆 7.89 MB | 🏆 968.24 KB | 22.01 KB  | 🏆 31.00 MB |
| vite     | 8.4.6         |       3472.77 ±  48.94 ms | 2.9x       | 7.90 MB    | 970.01 KB    | 22.64 KB  | 31.04 MB    |
| parcel   | 3.0.0-alpha.5 |       3560.66 ± 142.85 ms | 2.9x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.52 MB    |
| esbuild  | 0.28.2        |       3585.86 ±  36.18 ms | 3.0x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.89 MB    |
| rspack   | 2.3.7         |       5583.09 ± 148.53 ms | 4.6x       | 7.90 MB    | 984.42 KB    | 365.42 KB | 31.61 MB    |
| rsbuild  | 2.3.10        |       6580.21 ± 150.18 ms | 5.4x       | 8.16 MB    | 1000.16 KB   | 409.29 KB | 31.72 MB    |


### macOS Latest (updated 2026-12-31)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.5.0         |    🏆 1379.65 ± 178.47 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 355.21 KB | 33.29 MB    |
| rolldown | 1.6.0         |       2093.31 ± 234.12 ms | 1.5x       | 🏆 7.89 MB | 🏆 968.24 KB | 22.01 KB  | 🏆 31.00 MB |
| parcel   | 3.0.0-alpha.5 |       3416.47 ± 287.53 ms | 2.5x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.52 MB    |
| esbuild  | 0.28.2        |       3656.92 ± 471.93 ms | 2.7x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.89 MB    |
| vite     | 8.4.6         |       4405.16 ± 323.70 ms | 3.2x       | 7.90 MB    | 970.01 KB    | 22.64 KB  | 31.04 MB    |
| rspack   | 2.3.7         |      6383.99 ± 1106.09 ms | 4.6x       | 7.90 MB    | 984.42 KB    | 365.42 KB | 31.61 MB    |
| rsbuild  | 2.3.10        |      8594.92 ± 2276.60 ms | 6.2x       | 8.16 MB    | 1000.16 KB   | 409.29 KB | 31.72 MB    |


### Windows Latest (updated 2026-12-31)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS         | JS (gzip)    | CSS       | Sourcemaps  |
| -------- | ------------- | ------------------------: | ---------- | ---------- | ------------ | --------- | ----------- |
| bun      | 1.5.0         |    🏆 2002.88 ±  13.66 ms | 1.0x       | 8.01 MB    | 1.07 MB      | 355.21 KB | 33.33 MB    |
| rolldown | 1.6.0         |       2927.27 ±  34.43 ms | 1.5x       | 🏆 7.89 MB | 🏆 968.24 KB | 22.01 KB  | 🏆 31.00 MB |
| esbuild  | 0.28.2        |       3910.65 ±  40.99 ms | 2.0x       | 8.99 MB    | 1.33 MB      | 295.74 KB | 34.94 MB    |
| parcel   | 3.0.0-alpha.5 |       4172.28 ±  57.61 ms | 2.1x       | 11.81 MB   | 1.08 MB      | 22.86 KB  | 39.66 MB    |
| vite     | 8.4.6         |       4269.88 ± 303.90 ms | 2.1x       | 7.90 MB    | 970.03 KB    | 22.70 KB  | 31.04 MB    |
| rspack   | 2.3.7         |       6743.78 ± 103.88 ms | 3.4x       | 7.90 MB    | 984.40 KB    | 365.42 KB | 31.68 MB    |
| rsbuild  | 2.3.10        |       7515.66 ± 398.09 ms | 3.8x       | 8.16 MB    | 1000.09 KB   | 409.29 KB | 31.79 MB    |


<!-- REACT_DASHBOARD_BENCHMARK_END -->
