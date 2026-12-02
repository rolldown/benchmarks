#!/usr/bin/env python3
"""Summarize results.jsonl: per-variant medians, and paired per-round deltas vs a baseline.
Usage: python3 stats.py results.jsonl [baseline=main]"""
import json, sys, statistics as st, collections
recs = [json.loads(l) for l in open(sys.argv[1])]
base = sys.argv[2] if len(sys.argv) > 2 else 'main'
by = collections.defaultdict(list); rounds = collections.defaultdict(dict)
for r in recs: by[r['variant']].append(r); rounds[r['round']][r['variant']] = r
for v, rs in sorted(by.items(), key=lambda kv: kv[0] != base):
    w = [x['wall'] for x in rs]
    print(f"{v:12s} n={len(rs):2d} wall {st.median(w):6.1f}s [{min(w):.1f}-{max(w):.1f}]  cpu {st.median(x['cpu'] for x in rs):6.1f}s  rss {st.median(x['rss_mb'] for x in rs):6.0f}MB")
q = lambda l, p: sorted(l)[int(p * (len(l) - 1))]
print(f'\npaired per-round delta vs {base}: median [IQR]')
for v in sorted(by):
    if v == base: continue
    parts = []
    for k in ('wall', 'cpu', 'rss_mb'):
        l = [x[v][k] / x[base][k] - 1 for x in rounds.values() if v in x and base in x]
        parts.append(f"{k} {st.median(l)*100:+.1f}% [{q(l,.25)*100:+.1f},{q(l,.75)*100:+.1f}]")
    print(f'  {v:12s} ' + '  '.join(parts))
