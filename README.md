# Rolldown Benchmark

## Source apps

- Apps containing a mix of React JSX components and plain JS from `node_modules`, with total modules ranging from 2.4k to 19k:
  - `apps/1000`: 2413 modules(1000 JSX components + 1413 JS modules in node_modules)
  - `apps/3000`: 5714 modules(3000 JSX components + 2714 JS modules in node_modules)
  - `apps/5000`: 9014 modules(5000 JSX components + 4014 JS modules in node_modules)
  - `apps/10000`: 19014 modules(10000 JSX components + 9014 JS modules in node_modules)
- The original esbuild `three10x` benchmark
- `rome` based on https://github.com/rome/tools/tree/archived-js, total 1195 typescript file

## Configuration

All tools are configured to use a minimal configuration that:
* enables production mode
    * enables minification
    * enables sourcemaps
* disables gzip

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

### Ubuntu Latest (updated 2026-12-04)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS      | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | ------- | --------- | ---------- |
| bun      | 1.4.5         |        968.37 ±  39.07 ms | 1.0x       | 4.95 MB | not found | 12.39 MB   |
| parcel   | 3.0.0-alpha.5 |       1182.90 ±  43.07 ms | 1.2x       | 6.07 MB | 42 B      | 16.13 MB   |
| rolldown | 1.4.0         |       2147.93 ±  26.21 ms | 2.2x       | 5.00 MB | not found | 13.60 MB   |
| esbuild  | 0.28.2        |       2535.08 ±  29.44 ms | 2.6x       | 5.68 MB | 38 B      | 14.26 MB   |
| vite     | 8.4.1         |       2595.22 ±  18.96 ms | 2.7x       | 4.98 MB | not found | 13.77 MB   |
| rspack   | 2.3.5         |       4004.63 ±  26.43 ms | 4.1x       | 4.95 MB | not found | 12.24 MB   |
| rsbuild  | 2.3.7         |       4322.00 ±  31.10 ms | 4.5x       | 4.95 MB | not found | 12.08 MB   |


### macOS Latest (updated 2026-12-04)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS      | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | ------- | --------- | ---------- |
| bun      | 1.4.5         |        822.03 ± 101.27 ms | 1.0x       | 4.95 MB | not found | 12.39 MB   |
| parcel   | 3.0.0-alpha.5 |       1115.86 ± 101.31 ms | 1.4x       | 6.07 MB | 42 B      | 16.13 MB   |
| rolldown | 1.4.0         |       1727.14 ± 285.12 ms | 2.1x       | 5.00 MB | not found | 13.60 MB   |
| esbuild  | 0.28.2        |       2779.53 ± 563.78 ms | 3.4x       | 5.68 MB | 38 B      | 14.26 MB   |
| vite     | 8.4.1         |       3236.93 ± 545.17 ms | 3.9x       | 4.98 MB | not found | 13.77 MB   |
| rspack   | 2.3.5         |      5072.43 ± 1343.63 ms | 6.2x       | 4.95 MB | not found | 12.24 MB   |
| rsbuild  | 2.3.7         |      6216.32 ± 1344.00 ms | 7.6x       | 4.95 MB | not found | 12.08 MB   |


### Windows Latest (updated 2026-12-04)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS      | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | ------- | --------- | ---------- |
| bun      | 1.4.5         |       2373.36 ± 199.89 ms | 1.0x       | 4.95 MB | not found | 12.82 MB   |
| parcel   | 3.0.0-alpha.5 |       2745.58 ± 150.89 ms | 1.2x       | 6.07 MB | 42 B      | 16.68 MB   |
| rolldown | 1.4.0         |       3331.95 ± 296.44 ms | 1.4x       | 5.00 MB | not found | 14.02 MB   |
| esbuild  | 0.28.2        |       3381.16 ±  86.64 ms | 1.4x       | 5.68 MB | 38 B      | 14.68 MB   |
| vite     | 8.4.1         |       3831.62 ±  29.69 ms | 1.6x       | 4.98 MB | not found | 14.19 MB   |
| rspack   | 2.3.5         |       5192.35 ± 138.26 ms | 2.2x       | 4.95 MB | not found | 12.66 MB   |
| rsbuild  | 2.3.7         |       5625.93 ±  52.83 ms | 2.4x       | 4.95 MB | not found | 12.50 MB   |


<!-- BENCHMARK_END -->
