"""Times several Brrrty binaries on one site, in turn: a first build, then one after a content edit."""
import os, pathlib, shutil, statistics as st, subprocess, sys, time
site, rounds, bins = pathlib.Path(sys.argv[1]).resolve(), int(sys.argv[2]), sys.argv[3:]
tmp = pathlib.Path(os.environ["RUNNER_TEMP"]) / "t1490"
shutil.rmtree(tmp, ignore_errors=True); tmp.mkdir()
def page_to_edit(titled):
    """As xtask's: the first by name in the folder with the most Markdown pages."""
    found = {}
    for p in sorted(site.rglob("*.md")):
        dirs = p.relative_to(site).parts[:-1]
        if any(x == "node_modules" or x[0] in "._" for x in dirs) or p.is_symlink(): continue
        if titled and not p.read_bytes().startswith((b"---\n", b"---\r\n")): continue
        if titled or dirs: found.setdefault(p.parent, []).append(p)
    return max(found.values(), key=len)[0] if found else None
page = page_to_edit(True) or page_to_edit(False)
times = {(b, k): [] for b in bins for k in ("first", "edit")}
def build(b, kind, keep=False):
    out = tmp / "out"; shutil.rmtree(out, ignore_errors=True)
    env = {**os.environ, "XDG_CACHE_HOME": str(tmp / "cache")}
    t = time.perf_counter()
    p = subprocess.run(["unshare", "-rn", b, "build", *os.environ.get("BUILD_FLAGS", "").split(), "--quiet", "--output", str(out)], cwd=site, env=env, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    if kind: times[b, kind].append((time.perf_counter() - t) * 1000)
    if p.returncode: print("exit", p.returncode, os.path.basename(b), kind)
    if keep: shutil.copytree(out, tmp / ("kept-" + os.path.basename(b)))
for r in range(-1, rounds):
    k = r % len(bins)
    for b in bins[k:] + bins[:k]:
        shutil.rmtree(tmp / "cache", ignore_errors=True)
        build(b, "first" if r >= 0 else None, keep=r < 0)
        if page:
            was = page.read_bytes(); page.write_bytes(was + b"\n\nOne more line.\n")
            build(b, "edit" if r >= 0 else None)
            page.write_bytes(was)
print(f"| {site.name} | first build | | after an edit | |\n|---|---|---|---|---|")
base = {k: st.median(times[bins[0], k] or [0]) for k in ("first", "edit")}
for b in bins:
    row = [os.path.basename(b)]
    for k in ("first", "edit"):
        m = st.median(times[b, k] or [0])
        # By round, against the first binary: what the machine does to one round it does to both.
        d = st.median([x / y for x, y in zip(times[b, k], times[bins[0], k])] or [1])
        row += [f"{m:.0f} ms", f"{(d - 1) * 100:+.1f}%"]
    print("| " + " | ".join(row) + " |")
for b in bins[1:]:
    d = subprocess.run(["diff", "-rq", tmp / ("kept-" + os.path.basename(bins[0])), tmp / ("kept-" + os.path.basename(b))], capture_output=True, text=True).stdout
    print("output of", os.path.basename(b), "is the same" if not d else "differs in %d files" % len(d.splitlines()))
