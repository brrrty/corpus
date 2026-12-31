"""Builds one installed site again and again with its own 11ty and says which files changed.

    python3 -I repeat.py <site folder> <folder with brrrty's xtask/src> <builds> <out.json> [file ...]

Each `file` (a path in the output) is shown in full detail: the order of its `<loc>` entries, once
per version of it. The builds take turns at four ways to run: idle, with every core busy, with the
disk cache dropped, and with both. The conditions are those of brrrty's corpus harness: a frozen
clock, seeded randomness, no network, nothing of the runner's environment.
"""

import collections
import hashlib
import json
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile

BUSY = (
    "import os,sys\n"
    "while True:\n"
    "  for r,_,fs in os.walk(sys.argv[1]):\n"
    "    for f in fs:\n"
    "      try: open(os.path.join(r,f),'rb').read()\n"
    "      except OSError: pass\n"
)
MODES = [("idle", False, False), ("load", True, False), ("cold", False, True), ("cold+load", True, True)]


def main():
    site, shims = pathlib.Path(sys.argv[1]).resolve(), pathlib.Path(sys.argv[2]).resolve()
    builds, report, shown = int(sys.argv[3]), pathlib.Path(sys.argv[4]), sys.argv[5:]
    work = pathlib.Path(tempfile.mkdtemp(prefix="repeat-"))
    out, tmp = work / "out", work / "t"
    env = {
        "PATH": os.environ["PATH"],
        "HOME": os.environ["HOME"],
        "TZ": "America/Chicago",
        "LC_ALL": "en_US.UTF-8",
        "SOURCE_DATE_EPOCH": os.environ["EPOCH"],
        "BRRRTY_JS_RANDOM_SEED": os.environ["SEED"],
        "GIT_CONFIG_COUNT": "1",
        "GIT_CONFIG_KEY_0": "safe.directory",
        "GIT_CONFIG_VALUE_0": "*",
        "TMPDIR": str(tmp),
    }
    cmd = "node_modules/@11ty/eleventy/cmd.cjs"
    preload = [a for s in ("freeze-time.cjs", "seed-random.cjs") for a in ("--require", str(shims / s))]

    def build(extra=(), more=None):
        for d in (out, tmp):
            shutil.rmtree(d, ignore_errors=True)
        tmp.mkdir()
        run = ["unshare", "-rn", "node", *preload, *extra, cmd, "--quiet", f"--output={out}"]
        done = subprocess.run(run, cwd=site, env={**env, **(more or {})}, capture_output=True, text=True)
        if done.returncode:
            print(f"11ty failed ({done.returncode}):\n{done.stderr[-3000:]}", flush=True)
        return done.returncode == 0

    versions = collections.defaultdict(lambda: collections.defaultdict(list))
    ran = []
    for n in range(builds):
        mode, load, cold = MODES[n % len(MODES)]
        if cold:
            subprocess.run(["sudo", "sh", "-c", "sync; echo 3 > /proc/sys/vm/drop_caches"], check=True)
        noise = []
        try:
            if load:
                noise = [
                    subprocess.Popen([sys.executable, "-I", "-c", BUSY, str(site / "node_modules")])
                    for _ in range(os.cpu_count() or 1)
                ]
            ok = build()
        finally:
            for p in noise:
                p.kill()
                p.wait()
        if not ok:
            continue
        ran.append(mode)
        now = {}
        for path in sorted(p for p in out.rglob("*") if p.is_file()):
            rel, data = str(path.relative_to(out)), path.read_bytes()
            digest = hashlib.sha256(data).hexdigest()[:12]
            if rel in shown and digest not in versions[rel]:
                print(f"== {rel} {digest}, first in build {n} ({mode})")
                for i, loc in enumerate(re.findall(rb"<loc>(.*?)</loc>", data)):
                    print(f"  {i:4} {loc.decode('utf-8', 'replace')}")
            versions[rel][digest].append(mode)
            if rel in shown:
                now[rel] = digest
        print(f"build {n} ({mode}): " + ", ".join(f"{r} {d}" for r, d in now.items()), flush=True)

    total = len(ran)
    varying = {r: {d: collections.Counter(m) for d, m in v.items()} for r, v in versions.items()
               if len(v) > 1 or sum(map(len, v.values())) != total}
    print(f"\n{total} builds {dict(collections.Counter(ran))}, {len(versions)} files, {len(varying)} not the same every time")
    for r, v in list(sorted(varying.items()))[:60]:
        print(f"  {r}: " + "; ".join(f"{d} {dict(m)}" for d, m in v.items()))
    hashes = {r: {d: len(m) for d, m in v.items()} for r, v in versions.items()}
    report.write_text(json.dumps({"builds": total, "modes": ran, "files": hashes}, indent=1))

    # The order 11ty adds the pages in, from one more build (its hook changes the timing).
    order = work / "order.txt"
    if build(["--require", str(shims / "dump-order.cjs")], {"ORDER_OUT": str(order)}) and order.is_file():
        print("\n== order 11ty adds the pages in, one more build")
        print("\n".join(line.split("\t")[0] for line in order.read_text().splitlines()))


if __name__ == "__main__":
    main()
