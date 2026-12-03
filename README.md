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

### Benchmark Results for `apps/10000`

<!-- BENCHMARK_START -->

### Ubuntu Latest (updated 2026-12-03)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS      | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | ------- | --------- | ---------- |
| bun      | 1.4.5         |        628.14 ±  13.41 ms | 1.0x       | 4.95 MB | not found | 12.39 MB   |
| parcel   | 3.0.0-alpha.5 |        844.23 ±  54.33 ms | 1.3x       | 6.07 MB | 42 B      | 16.13 MB   |
| rolldown | 1.2.14        |       1573.13 ±   9.37 ms | 2.5x       | 5.00 MB | not found | 13.59 MB   |
| esbuild  | 0.28.2        |       1704.97 ±  12.52 ms | 2.7x       | 5.68 MB | 38 B      | 14.26 MB   |
| vite     | 8.3.4         |       2018.23 ±  25.89 ms | 3.2x       | 4.98 MB | 1 B       | 13.64 MB   |
| rspack   | 2.2.8         |       2874.62 ±  27.47 ms | 4.6x       | 4.95 MB | not found | 12.24 MB   |
| rsbuild  | 2.2.12        |       3244.31 ±  52.81 ms | 5.2x       | 4.95 MB | not found | 12.08 MB   |


### macOS Latest (updated 2026-12-03)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS      | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | ------- | --------- | ---------- |
| bun      | 1.4.5         |        817.96 ±  73.58 ms | 1.0x       | 4.95 MB | not found | 12.39 MB   |
| parcel   | 3.0.0-alpha.5 |       1405.57 ± 298.49 ms | 1.7x       | 6.07 MB | 42 B      | 16.13 MB   |
| rolldown | 1.2.14        |       2602.87 ± 425.03 ms | 3.2x       | 5.00 MB | not found | 13.59 MB   |
| esbuild  | 0.28.2        |       2770.34 ± 463.46 ms | 3.4x       | 5.68 MB | 38 B      | 14.26 MB   |
| vite     | 8.3.4         |       3224.04 ± 539.42 ms | 3.9x       | 4.98 MB | 1 B       | 13.64 MB   |
| rspack   | 2.2.8         |      4841.56 ± 1003.78 ms | 5.9x       | 4.95 MB | not found | 12.24 MB   |
| rsbuild  | 2.2.12        |      5746.29 ± 1136.89 ms | 7.0x       | 4.95 MB | not found | 12.08 MB   |


### Windows Latest (updated 2026-12-03)

| Tool     | Version       | Time (mean ± σ)           | Comparison | JS      | CSS       | Sourcemaps |
| -------- | ------------- | ------------------------: | ---------- | ------- | --------- | ---------- |
| bun      | 1.4.5         |       1901.94 ±  89.27 ms | 1.0x       | 4.95 MB | not found | 12.82 MB   |
| parcel   | 3.0.0-alpha.5 |       2727.99 ±  98.62 ms | 1.4x       | 6.07 MB | 42 B      | 16.68 MB   |
| rolldown | 1.2.14        |       3050.27 ±  28.42 ms | 1.6x       | 5.00 MB | not found | 14.01 MB   |
| esbuild  | 0.28.2        |       3563.16 ± 374.63 ms | 1.9x       | 5.68 MB | 38 B      | 14.68 MB   |
| vite     | 8.3.4         |       3940.44 ±  30.46 ms | 2.1x       | 4.98 MB | 1 B       | 14.07 MB   |
| rspack   | 2.2.8         |       5571.25 ±  45.51 ms | 2.9x       | 4.95 MB | not found | 12.66 MB   |
| rsbuild  | 2.2.12        |       6117.30 ±  40.87 ms | 3.2x       | 4.95 MB | not found | 12.50 MB   |


<!-- BENCHMARK_END -->
