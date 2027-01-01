#!/usr/bin/env python3
"""Turn a merged corpus run into the compatibility chart.

    progress.py corpus.json history.csv compat.svg [--date=YYYY-MM-DD] [--walls=walls.json]
    progress.py --slowest corpus.json

Reads the merged results (a list of xtask SiteResult objects), puts each site
in its furthest stage, appends or replaces today's row in history.csv, and
draws compat.svg from the whole history.

With --walls, it also counts walls: a wall is one of a site's blocking doctor
groups, by its cause (numbers and file names left out, so "24 TODO markers"
and "23 TODO markers" are one wall). walls.json keeps, per site, the hashes
of its walls at the end of the previous day; a wall that is gone today counts
as cleared, unless the site fell back a stage (then later walls are hidden,
not cleared). Only hashes are stored, and no wall text reaches the SVG.

Speed is counted on the byte-identical sites that were timed: a site's ratio
is the median of Brrrty's build times over the median of 11ty's, both on the
same host, so above 1 is slower than 11ty. There are two, never one in place of the
other: Brrrty's first build of a site, which runs the order check, and its build
after a content edit, which may skip it. --slowest prints the ten sites with
the highest ratios, for the run's report.

The results come from jobs that ran third-party code, so they are untrusted:
only numbers and booleans are read from them, and no string from them reaches
the SVG except a version number that must look like one.
"""

import csv
import datetime
import hashlib
import json
import re
import statistics
import sys

STAGES = [
    ("config", "Config doesn't load"),
    ("blocked", "Config loads, pages refused"),
    ("some", "Some pages build"),
    ("all", "Every page builds"),
    ("identical", "Byte-identical to 11ty"),
]
# One-hue ordinal ramps, light->dark with progress (validated with the
# dataviz skill's validator, --ordinal, on #fcfcfb and #1a1a19).
LIGHT = ["#86b6ef", "#5598e7", "#2a78d6", "#1c5cab", "#0d366b"]
DARK = ["#184f95", "#256abf", "#3987e5", "#6da7ec", "#b7d3f6"]
FIELDS = ["date", "brrrty", "sites", "excluded"] + [k for k, _ in STAGES] + [
    "pages_identical",
    "pages_total",
    "walls_open",
    "walls_cleared",
    "walls_new",
    "speed_timed",
    "speed_slower",
    "speed_median",
    "speed_edit_timed",
    "speed_edit_slower",
    "speed_edit_median",
]
RANK = {k: i for i, (k, _) in enumerate(STAGES)}


def num(v):
    return v if isinstance(v, int) and not isinstance(v, bool) and v >= 0 else 0


def get(d, *path):
    for p in path:
        if not isinstance(d, dict):
            return None
        d = d.get(p)
    return d


def stage(r):
    """The site's furthest stage, or None when 11ty itself didn't build it."""
    if get(r, "reference", "ok") is not True:
        return None
    ref = num(r.get("reference_files"))
    c = r.get("compare") if isinstance(r.get("compare"), dict) else {}
    if (
        ref > 0
        and num(c.get("identical")) == ref
        and not any(num(c.get(k)) for k in ("different", "missing", "extra", "equivalent"))
    ):
        return "identical"
    total = num(get(r, "doctor", "pages_total"))
    building = num(get(r, "doctor", "pages_building"))
    if total == 0:
        return "config"
    if building == 0:
        return "blocked"
    if building < total:
        return "some"
    return "all"


def build_time(r, key):
    """The median of one tool's timed builds in ms, or 0 when there is none."""
    v = get(r, "timing", key)
    v = [n for n in map(num, v) if n] if isinstance(v, list) else []
    return statistics.median(v) if v else 0


FIRST, EDIT = "brrrty_host_ms", "brrrty_edit_ms"


def speeds(results, key=FIRST):
    """(ratio, 11ty ms, Brrrty ms, slug) of each byte-identical site with timings."""
    out = []
    for r in results:
        if not isinstance(r, dict) or stage(r) != "identical":
            continue
        e, b = build_time(r, "eleventy_native_ms"), build_time(r, key)
        if e and b:
            out.append((b / e, e, b, str(r.get("slug", ""))))
    return out


def slowest(results):
    """Markdown: the ten byte-identical sites that are slowest against 11ty."""
    rows = [s for s in speeds(results) if re.fullmatch(r"[A-Za-z0-9_.-]+", s[3])]
    rows.sort(key=lambda s: (-s[0], s[3]))
    edits = {slug: (ratio, b) for ratio, _, b, slug in speeds(results, EDIT)}
    out = ["", "## Brrrty's build time over 11ty's, on identical sites", ""]
    out += ["| build | sites | median | slower than 11ty |", "|---|---|---|---|"]
    for name, key in (("first build", FIRST), ("after a content edit", EDIT)):
        ratios = [s[0] for s in speeds(results, key)]
        if ratios:
            out.append(f"| {name} | {len(ratios)} | {statistics.median(ratios):.2f}x | {sum(x > 1 for x in ratios)} |")
    out += ["", "## Slowest identical sites against 11ty, by first build", ""]
    out += ["| site | 11ty | first build | / 11ty | after a content edit | / 11ty |", "|---|---|---|---|---|---|"]
    for ratio, e, b, slug in rows[:10]:
        after = f"{edits[slug][1] / 1000:.2f} s | {edits[slug][0]:.2f}x" if slug in edits else "- | -"
        out.append(f"| {slug} | {e / 1000:.2f} s | {b / 1000:.2f} s | {ratio:.2f}x | {after} |")
    return "\n".join(out) + "\n"


def summarize(results, date):
    row = {f: 0 for f in FIELDS}
    row["date"] = date
    versions = set()
    for r in results:
        if not isinstance(r, dict):
            continue
        row["sites"] += 1
        s = stage(r)
        if s is None:
            row["excluded"] += 1
            continue
        row[s] += 1
        row["pages_total"] += num(r.get("reference_files"))
        row["pages_identical"] += num(get(r, "compare", "identical"))
        m = re.fullmatch(r"brrrty (\d+\.\d+\.\d+)", str(r.get("brrrty", "")))
        if m:
            versions.add(m.group(1))
    for name, key in (("speed", FIRST), ("speed_edit", EDIT)):
        ratios = [s[0] for s in speeds(results, key)]
        row[f"{name}_timed"] = len(ratios)
        row[f"{name}_slower"] = sum(x > 1 for x in ratios)
        row[f"{name}_median"] = f"{statistics.median(ratios):.2f}" if ratios else ""
    row["brrrty"] = max(versions, key=lambda v: tuple(map(int, v.split(".")))) if versions else ""
    return row


def wall_key(text):
    k = re.sub(r"`[^`]*\.(njk|md|liquid|html|11ty\.js|js|json)`", "`F`", text)
    k = re.sub(r"\b[\w./-]+\.(njk|md|liquid|html|js|mjs|cjs|json)(:\d+(:\d+)?)?", "F", k)
    # A quoted URL or path (`/2003/02/12/...`) names the page, not the cause:
    # one wall per cause, not one per page (2026-12-03: 6,830 "walls" on one site).
    k = re.sub(r"`[^`]*/[^`]*`", "`P`", k)
    k = re.sub(r"\d+", "#", k)
    return hashlib.sha256(k[:140].encode()).hexdigest()[:16]


def site_walls(results):
    """{site hash: {"stage": rank, "walls": [wall hashes]}} for counted sites."""
    out = {}
    for r in results:
        if not isinstance(r, dict):
            continue
        st = stage(r)
        if st is None:
            continue
        site = hashlib.sha256(str(r.get("slug", "")).encode()).hexdigest()[:16]
        ws = set()
        groups = get(r, "doctor", "groups")
        for g in groups if isinstance(groups, list) else []:
            if isinstance(g, dict) and g.get("blocker") is True and isinstance(g.get("key"), str):
                ws.add(wall_key(g["key"]))
        out[site] = {"stage": RANK[st], "walls": sorted(ws)}
    return out


KEY_VERSION = 2  # bump when wall_key changes, so old keys don't count as cleared


def count_walls(state, today, date):
    """Compare today's walls with the previous day's; returns (row fields, new state)."""
    if state.get("key_version", 1) != KEY_VERSION:
        state = {}  # keys aren't comparable: start over, count nothing cleared
    if state.get("date") == date:
        base = state.get("base", {})
    else:
        base = state.get("sites", {})
    cleared = new = 0
    for site, now in today.items():
        before = base.get(site)
        if before is None:
            continue
        a, b = set(before["walls"]), set(now["walls"])
        if now["stage"] >= before["stage"]:
            cleared += len(a - b)
        new += len(b - a)
    merged = dict(base)
    merged.update(today)
    fields = {
        "walls_open": sum(len(v["walls"]) for v in today.values()),
        "walls_cleared": cleared,
        "walls_new": new,
    }
    return fields, {"key_version": KEY_VERSION, "date": date, "base": base, "sites": merged}


def load_history(path):
    try:
        with open(path, newline="") as f:
            return list(csv.DictReader(f))
    except FileNotFoundError:
        return []


def save_history(path, rows):
    with open(path, "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=FIELDS)
        w.writeheader()
        for r in rows:
            w.writerow({k: r.get(k, "") for k in FIELDS})


def svg(history):
    pad = 24
    last = history[-1]
    speed = last.get("speed_median") or ""
    edit = last.get("speed_edit_median") or ""
    down = 20 * (bool(speed) + bool(edit))  # room for the speed lines
    W, H = 760, 470 + down
    TOP = 330 + down  # the stages part; the walls panel sits below it
    n = lambda r, k: int(r.get(k) or 0)
    counted = sum(n(last, k) for k, _ in STAGES)
    pages_t, pages_i = n(last, "pages_total"), n(last, "pages_identical")
    pct = f"{100 * pages_i / pages_t:.1f}%" if pages_t else "0%"
    ver = last.get("brrrty") or ""
    out = []
    a = out.append
    a(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" '
      f'role="img" aria-label="Brrrty corpus compatibility: {n(last, "identical")} of {counted} sites byte-identical">')
    css = ["svg{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif}",
           ".bg{fill:#fcfcfb}.t1{fill:#1f1f1e}.t2{fill:#5e5d59}.grid{stroke:#e4e3df}"]
    css += [f".s{i}{{fill:{c}}}" for i, c in enumerate(LIGHT)]
    dark = [".bg{fill:#1a1a19}.t1{fill:#ecebe8}.t2{fill:#a3a29d}.grid{stroke:#383835}"]
    dark += [f".s{i}{{fill:{c}}}" for i, c in enumerate(DARK)]
    a("<style>" + "".join(css) + "@media (prefers-color-scheme:dark){" + "".join(dark) + "}</style>")
    a(f'<rect class="bg" width="{W}" height="{H}" rx="8"/>')
    a(f'<text class="t1" x="{pad}" y="34" font-size="17" font-weight="600">Corpus compatibility</text>')
    sub = (f"{counted} public 11ty sites, rebuilt daily with Brrrty {('v' + ver) if ver else 'main'}"
           f" · pages byte-identical: {pages_i:,} of {pages_t:,} ({pct})")
    a(f'<text class="t2" x="{pad}" y="56" font-size="13">{sub}</text>')

    if speed:
        first = "First build" if edit else "Build time"
        a(f'<text class="t2" x="{pad}" y="76" font-size="13">{first} on {n(last, "speed_timed")} timed identical sites: '
          f'median {float(speed):.2f}x 11ty\'s · {n(last, "speed_slower")} of {n(last, "speed_timed")} slower</text>')
    if edit:
        a(f'<text class="t2" x="{pad}" y="{76 + 20 * bool(speed)}" font-size="13">Build after a content edit on {n(last, "speed_edit_timed")} of them: '
          f'median {float(edit):.2f}x 11ty\'s · {n(last, "speed_edit_slower")} of {n(last, "speed_edit_timed")} slower</text>')

    # Today: one segmented bar, 2px gaps, 4px rounded ends.
    x0, bw, by, bh = pad, W - 2 * pad, 72 + down, 26
    x = x0
    segs = [(i, n(last, k)) for i, (k, _) in enumerate(STAGES) if n(last, k)]
    for j, (i, c) in enumerate(segs):
        w = bw * c / counted if counted else 0
        gap = 2 if j < len(segs) - 1 else 0
        a(f'<rect class="s{i}" x="{x:.1f}" y="{by}" width="{max(w - gap, 1):.1f}" height="{bh}" rx="4"/>')
        x += w

    # Legend with counts (identity never by color alone).
    lx, ly = pad, by + bh + 26
    for i, (k, label) in enumerate(STAGES):
        txt = f"{label} {n(last, k)}"
        a(f'<rect class="s{i}" x="{lx}" y="{ly - 10}" width="10" height="10" rx="2"/>')
        a(f'<text class="t1" x="{lx + 15}" y="{ly}" font-size="12">{txt}</text>')
        lx += 15 + 7 * len(txt) + 18
        if lx > W - 160 and i < len(STAGES) - 1:
            lx, ly = pad, ly + 20

    # History: one stacked column per run.
    hx, hy, hw, hh = pad + 26, ly + 30, W - 2 * pad - 26, TOP - (ly + 30) - 50
    top = max((sum(n(r, k) for k, _ in STAGES) for r in history), default=1) or 1
    for frac in (0, 0.5, 1):
        y = hy + hh - hh * frac
        a(f'<line class="grid" x1="{hx}" x2="{hx + hw}" y1="{y:.1f}" y2="{y:.1f}" stroke-width="1"/>')
        a(f'<text class="t2" x="{hx - 6}" y="{y + 4:.1f}" font-size="11" text-anchor="end">{round(top * frac)}</text>')
    shown = history[-60:]
    slot = hw / 60  # fixed slots: history grows from the left
    cw = max(min(slot - 2, 18), 1)
    for idx, r in enumerate(shown):
        cx = hx + idx * slot + (slot - cw) / 2
        y = hy + hh
        for i, (k, _) in enumerate(STAGES):
            c = n(r, k)
            if not c:
                continue
            h = hh * c / top
            a(f'<rect class="s{i}" x="{cx:.1f}" y="{y - h + 1:.1f}" width="{cw:.1f}" height="{max(h - 2, 1):.1f}" rx="1.5"/>')
            y -= h
    a(f'<text class="t2" x="{hx}" y="{hy + hh + 16:.1f}" font-size="11">{shown[0]["date"]}</text>')
    if len(shown) > 1:
        a(f'<text class="t2" x="{hx + hw}" y="{hy + hh + 16:.1f}" font-size="11" text-anchor="end">{shown[-1]["date"]}</text>')
    # Walls cleared: running total of blocking causes that went away, by run.
    vals = [int(r.get("walls_cleared") or 0) for r in history]
    cum, t = [], 0
    for v in vals:
        t += v
        cum.append(t)
    has = [bool(r.get("walls_open")) for r in history]
    wy = TOP + 6
    total = cum[-1] if cum else 0
    opened = n(last, "walls_open")
    a(f'<text class="t1" x="{pad}" y="{wy + 10}" font-size="15" font-weight="600">Walls cleared: {total:,}</text>')
    wsub = f"Blocking causes that went away since tracking began · {n(last, 'walls_cleared'):,} last run"
    if has[-1]:
        wsub += f" · {opened:,} open now ({n(last, 'walls_new'):,} newly uncovered)"
    a(f'<text class="t2" x="{pad}" y="{wy + 28}" font-size="12">{wsub}</text>')
    py, ph = wy + 40, 60
    wtop = max(cum, default=0) or 1
    shown_c = cum[-60:]
    a(f'<line class="grid" x1="{hx}" x2="{hx + hw}" y1="{py + ph}" y2="{py + ph}" stroke-width="1"/>')
    for idx, c in enumerate(shown_c):
        if not c:
            continue
        cx = hx + idx * slot + (slot - cw) / 2
        h = ph * c / wtop
        a(f'<rect class="s3" x="{cx:.1f}" y="{py + ph - h:.1f}" width="{cw:.1f}" height="{max(h, 1):.1f}" rx="1.5"/>')
    if total:
        lx2 = hx + (len(shown_c) - 1) * slot + slot / 2
        a(f'<text class="t1" x="{lx2:.1f}" y="{py + ph - ph * shown_c[-1] / wtop - 4:.1f}" font-size="11" text-anchor="middle">{total:,}</text>')

    note = "Top: sites per stage, by run. Bottom: walls cleared, running total."
    if n(last, "excluded"):
        note += f" Not counted: {n(last, 'excluded')} where 11ty itself didn't build in the runner."
    a(f'<text class="t2" x="{pad}" y="{H - 10}" font-size="11">{note}</text>')
    a("</svg>")
    return "\n".join(out) + "\n"


def main(argv):
    if argv[:1] == ["--slowest"]:
        with open(argv[1]) as f:
            results = json.load(f)
        if not isinstance(results, list):
            raise SystemExit("expected a list of site results")
        print(slowest(results), end="")
        return
    args = [a for a in argv if not a.startswith("--")]
    date = datetime.date.today().isoformat()
    walls_path = None
    for a in argv:
        if a.startswith("--date="):
            date = a.split("=", 1)[1]
        elif a.startswith("--walls="):
            walls_path = a.split("=", 1)[1]
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", date):
        raise SystemExit("bad --date")
    results_path, history_path, svg_path = args
    results = json.load(open(results_path))
    if not isinstance(results, list):
        raise SystemExit("expected a list of site results")
    row = summarize(results, date)
    if walls_path:
        try:
            with open(walls_path) as f:
                state = json.load(f)
        except FileNotFoundError:
            state = {}
        fields, state = count_walls(state if isinstance(state, dict) else {}, site_walls(results), date)
        row.update(fields)
        with open(walls_path, "w") as f:
            json.dump(state, f, sort_keys=True)
    history = [r for r in load_history(history_path) if r.get("date") != date] + [row]
    history.sort(key=lambda r: r["date"])
    save_history(history_path, history)
    with open(svg_path, "w") as f:
        f.write(svg(history))
    print(json.dumps(row))


if __name__ == "__main__":
    main(sys.argv[1:])
