"""Builds one installed site again and again with its own 11ty and says which files changed.

    python3 -I repeat.py <site folder> <folder with brrrty's xtask/src> <builds> <out.json> [file ...]

Each `file` (a path in the output) is shown in full detail: the order of its `<loc>` entries, once
per version of it. With LATE=<n> it runs no such builds, but compares one build with <n> others, in
each of which one JavaScript data file of the site (evenly picked) has its data half a second late,
as a slow disk would do: a file that changes then follows the order the data files load in. With
LATE=random:<n> each of the <n> builds has all of them late, by up to a second, each by its own time.
With LATE=first:<file>,<file> all but that file and those of the folders around it are late, a build
for each.
With LATE=js:<n> it makes n pairs of builds: one adds the site's `.11ty.js` templates before all its
other templates, one after them, and all else keeps its order.
The builds take turns at four ways to run: idle, with every core busy, with the
disk cache dropped, and with both. The conditions are those of brrrty's corpus harness: a frozen
clock, seeded randomness, no network, nothing of the runner's environment.
"""

import collections
import difflib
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


def hold_imports(site):
    require = site / "node_modules/@11ty/eleventy/src/Util/Require.js"
    code = require.read_text()
    old = "promise = import(urlPath);"
    if code.count(old) != 1:
        sys.exit("11ty's import isn't where it was")
    held = ("promise = (process.env.LATE_FILE && absolutePath.endsWith(process.env.LATE_FILE)) "
            "? new Promise((r) => setTimeout(r, 500)).then(() => import(urlPath)) "
            ": (process.env.LATE_BUT && absolutePath.includes('.11tydata.') "
            "&& !process.env.LATE_BUT.split(',').some((f) => absolutePath.endsWith(f))) "
            "? new Promise((r) => setTimeout(r, 500)).then(() => import(urlPath)) "
            ": (process.env.LATE_SEED && absolutePath.includes('.11tydata.')) "
            "? import('node:crypto').then(({ createHash }) => new Promise((r) => setTimeout(r, "
            "createHash('md5').update(process.env.LATE_SEED + absolutePath).digest().readUInt16LE(0) % 1000)))"
            ".then(() => import(urlPath)) : import(urlPath);")
    require.write_text(code.replace(old, held))


def late(site, out, build, how, what, report, shown):
    """Which files change when one data file loads late. Only its `import()` is held back, in
    11ty's own `Require.js`: all else keeps its timing."""
    if how == "js":
        # `add` puts a template in the map when its data is there: hold back that step, for the
        # JavaScript templates or for all the others. Timers of one length end in the order they began.
        require = site / "node_modules/@11ty/eleventy/src/TemplateMap.js"
        code = require.read_text()
        old = next((o for o in ("let entries = await template.getTemplateMapEntries(data);",
                                "let data = await template.getData();",
                                "for (let map of await template.getTemplateMapEntries()) {") if code.count(o) == 1), None)
        if old is None:
            sys.exit("11ty's TemplateMap.add isn't as it was")
        wait = ("if (process.env.JS_PLACE && (process.env.JS_PLACE === 'last') === "
                "/\\.11ty\\.[cm]?js$/.test(template.inputPath)) await new Promise((r) => setTimeout(r, 1000));")
        # After its data where that is a step of its own, so that what the templates share loads as ever.
        if "getData()" in old:
            wait = old + " " + wait
        elif "= await" in old:
            wait += " " + old
        else:
            wait = "let held = await template.getTemplateMapEntries(); " + wait + " for (let map of held) {"
        require.write_text(code.replace(old, wait))
    else:
        hold_imports(site)
    found = subprocess.run(["git", "ls-files", "*.11tydata.js", "*.11tydata.cjs", "*.11tydata.mjs"],
                           cwd=site, capture_output=True, text=True, check=True).stdout.split("\n")
    found = sorted(f for f in found if f)
    def above(file):
        """The file and the data files of the folders around it, which its pages wait for too."""
        folder = str(pathlib.PurePosixPath(file).parent)
        return [f for f in found if folder == (d := str(pathlib.PurePosixPath(f).parent)) or folder.startswith(d + "/")]

    if how == "js":
        waits = {f"JavaScript templates {place}, {n}": {"JS_PLACE": place} for n in range(int(what)) for place in ("first", "last")}
    elif how == "first":
        waits = {f: {"LATE_BUT": ",".join("/" + a for a in above(f))} for f in found if f in what.split(",")}
    elif how == "random":
        waits = {f"seed {n}": {"LATE_SEED": f"seed {n}"} for n in range(int(what))}
    else:
        waits = {f: {"LATE_FILE": "/" + f} for f in found[:: max(1, -(-len(found) // int(what)))]}

    def files():
        return {str(p.relative_to(out)): p.read_bytes() for p in out.rglob("*") if p.is_file()}

    if not build() or not (first := files()) or not build():
        sys.exit("11ty failed")
    again = files()
    noisy = {f for f in first.keys() | again.keys() if first.get(f) != again.get(f)}
    print(f"{len(found)} data files, {len(first)} files written, {len(noisy)} differ with none late")
    changed = {}
    for file, env in waits.items():
        if not build(more=env):
            continue
        now = files()
        changed[file] = sorted(f for f in first.keys() | now.keys()
                               if first.get(f) != now.get(f) and f not in noisy)
        print(f"{file} {how or 'late'}: {len(changed[file])} files change {changed[file][:4]}", flush=True)
        for f in shown:
            if f in changed[file]:
                a, b = (x.get(f, b"").decode("utf-8", "replace").splitlines() for x in (first, now))
                print("\n".join(list(difflib.unified_diff(a, b, lineterm="", n=0))[:30]))
    every = sorted({f for c in changed.values() for f in c})
    print(f"\n{len(changed)} builds with some late: {len(every)} files change in some")
    report.write_text(json.dumps({"late": changed, "noisy": sorted(noisy)}, indent=1))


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
    # Before 3.0 it was cmd.js.
    cmd = next(c for c in ("node_modules/@11ty/eleventy/cmd.cjs", "node_modules/@11ty/eleventy/cmd.js")
               if (site / c).is_file())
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

    if os.environ.get("LATE"):
        how, _, what = os.environ["LATE"].rpartition(":")
        late(site, out, build, how, what, report, shown)
        return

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
