#!/usr/bin/env python3
"""Interleaved A/B runner. Each round runs every variant once, in random order, swapping the
rolldown dist symlink before each build. Records wall, user+sys CPU and peak RSS of the child
tree (wait4). Usage:
  python3 run.py <out-dir> <variants,comma,separated> <rounds> <results.jsonl> <app-dir> -- <cmd...>
"""
import os, sys, time, json, random, subprocess, platform
out, variants, rounds, res, app = sys.argv[1:6]
cmd = sys.argv[sys.argv.index('--') + 1:]
variants = variants.split(','); rounds = int(rounds)
STORE = open(os.path.join(out, 'STORE')).read().strip()
RSS_DIV = 1024 * 1024 if platform.system() == 'Darwin' else 1024  # ru_maxrss: bytes on macOS, KiB on Linux
def use(v):
    tmp = STORE + '/dist.tmp'
    if os.path.lexists(tmp): os.remove(tmp)
    os.symlink(os.path.join(out, 'v', v, 'dist'), tmp); os.replace(tmp, STORE + '/dist')
def run():
    env = dict(os.environ); env.pop('RUST_BACKTRACE', None); env.setdefault('NODE_ENV', 'production')
    t = time.perf_counter()
    p = subprocess.Popen(cmd, cwd=app, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE, env=env)
    err = p.stderr.read()
    _, status, ru = os.wait4(p.pid, 0)
    wall = time.perf_counter() - t
    if status != 0: sys.exit(f'build failed:\n{err.decode()[-3000:]}')
    return dict(wall=wall, cpu=ru.ru_utime + ru.ru_stime, rss_mb=ru.ru_maxrss / RSS_DIV)
with open(res, 'a') as f:
    for r in range(rounds):
        order = variants[:]; random.shuffle(order)
        for v in order:
            use(v); m = run()
            f.write(json.dumps(dict(round=r, variant=v, **m)) + '\n'); f.flush()
            print(f'round {r} {v}: {m["wall"]:.1f}s cpu {m["cpu"]:.1f}s rss {m["rss_mb"]:.0f}MB', flush=True)
