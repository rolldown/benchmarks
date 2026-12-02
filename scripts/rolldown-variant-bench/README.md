# rolldown lobehub benchmark

Compares rolldown `main` with `main` + three perf PRs on lobehub's production SPA build
(`vite build`, Vite 8.4.0, ~2.2k chunks): #12037 `perf/js-hook-call-overhead`,
#12038 `perf/zero-copy-hook-code`, #12039 `perf/js-glue-output-and-module-info`.

## Steps

```sh
# Run from this directory. Paths to your checkouts:
ROLLDOWN=~/code/rolldown   # rolldown/rolldown with deps installed (`just init` or `pnpm install`)
LOBEHUB=~/code/lobehub     # git clone https://github.com/lobehub/lobehub && pnpm install

# 1. Build variants: work/v/main (origin/main) and work/v/combined (main + the 3 branches)
./build-variants.sh "$ROLLDOWN" ./work
cp -R work/v/main work/v/mainAA          # A/A control: identical binary, separate path

# 2. Make lobehub's vite use the variant dists (moves the published dist aside)
./link-variants.sh ./work "$LOBEHUB"

# 3. Interleaved runs (3 builds per round; ~50 s each on a 4-vCPU Linux VM)
python3 run.py ./work main,mainAA,combined 12 work/results.jsonl "$LOBEHUB" -- \
  node --max-old-space-size=8192 node_modules/vite/bin/vite.js build

# 4. Summary: medians, and paired per-round deltas vs main (trust the paired numbers)
python3 stats.py work/results.jsonl main

# 5. Restore lobehub's published rolldown
./restore.sh ./work
```

Read the result against the `mainAA` row: a delta inside the A/A spread is noise.

Optional output check: build once per variant (`ln -sfn $PWD/work/v/<v>/dist "$(cat work/STORE)/dist"`
then the vite command), copy `lobehub/dist/desktop` aside, and `diff -r` the two copies.
In the Linux run, all 2,295 files were byte-identical.

## Reference (Linux, 4 vCPU, baseline e0b647b7 = main before #12034)

| | wall | CPU | peak RSS |
|---|---|---|---|
| main | 52.2 s | 100.0 s | 4.66 GB |
| main + 4 PRs (incl. #12034) | 49.9 s | 94.9 s | 4.70 GB |
| paired delta | −4.3% [IQR −5.1, −2.5] | −4.2% | +0.9% (noise; A/A −2.5%) |
