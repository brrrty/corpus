import sys, statistics, collections
d = collections.defaultdict(list); rc = collections.defaultdict(set)
for line in open(sys.argv[1]):
    n, us, r = line.split(); d[n].append(int(us) / 1000); rc[n].add(r)
for n, v in d.items():
    print(f"{n:28} n={len(v):3} median {statistics.median(v):8.1f}  min {min(v):8.1f}  max {max(v):8.1f}  {sorted(rc[n])}")
