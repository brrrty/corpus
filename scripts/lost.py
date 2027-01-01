#!/usr/bin/env python3
"""Fail a full run when a site lost what it had in the full run before.

    lost.py corpus.json last.json sites.toml [--run=ID]

last.json keeps, per site, what the previous full run found; it is rewritten
each time. The exit code is 1, with each site named, when a site that was
byte-identical isn't now, when pages that built are refused now, or when such
a site has no result. So each loss fails one run: the next compares with it.
A site 11ty itself didn't build can't be judged, and keeps its old entry.

Speed never fails a run. Each identical site's build time as a share of 11ty's
is compared with the run before, and a median change over 3% is reported, for
the first build and for the build after a content edit.

Running again with the same --run compares with the same earlier run, so
re-running a failed job doesn't turn it green.

The results are untrusted, as in progress.py. Site names come from sites.toml,
never from a result.
"""

import json
import statistics
import sys
import tomllib

import progress

SPEEDS = (("first", "first build", progress.FIRST), ("edit", "build after a content edit", progress.EDIT))
SPEED_LIMIT = 0.03


def entry(r):
    """What a later run compares with."""
    e = {
        "identical": progress.stage(r) == "identical",
        "building": progress.num(progress.get(r, "doctor", "pages_building")),
        "total": progress.num(progress.get(r, "doctor", "pages_total")),
    }
    for field, _, key in SPEEDS:
        ratios = progress.speeds([r], key)
        e[field] = ratios[0][0] if ratios else None
    return e


def loss(before, now):
    """How `now` is worse than `before`, or None."""
    if before["identical"]:
        return None if now["identical"] else "was byte-identical and isn't now"
    if now["identical"]:
        return None
    built, total = now["building"], now["total"]
    # A site can have fewer pages (remote data): only more refused ones count.
    refused = total - built > before["total"] - before["building"]
    if built < before["building"] and (total == 0 or refused):
        return f"built {before['building']} of {before['total']} pages and now builds {built} of {total}"
    return None


def compare(base, results, listed):
    """(new entries, losses by site, sites 11ty didn't build)."""
    found = {r.get("slug"): r for r in results if isinstance(r, dict) and isinstance(r.get("slug"), str)}
    sites, lost, unchecked = {}, {}, []
    for slug in listed:
        before, r = base.get(slug), found.get(slug)
        old = {**before, "first": None, "edit": None} if before else None
        if r is None or progress.stage(r) is None:
            if old:
                sites[slug] = old
                if r is not None:
                    unchecked.append(slug)
                elif old["identical"] or old["building"]:
                    lost[slug] = "has no result"
            continue
        sites[slug] = entry(r)
        why = before and loss(before, sites[slug])
        if why:
            lost[slug] = why
    return sites, lost, unchecked


def speed_changes(base, sites):
    """(name, median change, sites compared) for each kind of build."""
    for field, name, _ in SPEEDS:
        changes = [
            now[field] / base[slug][field] - 1
            for slug, now in sites.items()
            if now[field] and base.get(slug, {}).get(field)
        ]
        if changes:
            yield name, statistics.median(changes), len(changes)


def main(argv):
    args = [a for a in argv if not a.startswith("--")]
    run = next((a.split("=", 1)[1] for a in argv if a.startswith("--run=")), "")
    results_path, state_path, list_path = args
    with open(results_path) as f:
        results = json.load(f)
    if not isinstance(results, list):
        raise SystemExit("expected a list of site results")
    with open(list_path, "rb") as f:
        listed = [s["repo"].replace("/", "__") for s in tomllib.load(f)["site"]]
    try:
        with open(state_path) as f:
            state = json.load(f)
    except FileNotFoundError:
        state = {}
    base = state.get("base" if run and state.get("run") == run else "sites", {})

    sites, lost, unchecked = compare(base, results, listed)
    with open(state_path, "w") as f:
        json.dump({"run": run, "base": base, "sites": sites}, f, sort_keys=True, indent=0)

    print("## Against the previous full run\n")
    if not base:
        print("No earlier run to compare with: this one is recorded.")
        return 0
    for slug, why in lost.items():
        print(f"- **{slug}** {why}")
        print(f"::error::{slug} {why}", file=sys.stderr)
    if not lost:
        print("No site lost an identical build or a page that built.")
    if unchecked:
        print(f"\nNot checked, 11ty didn't build: {', '.join(unchecked)}")
    print()
    for name, change, n in speed_changes(base, sites):
        text = f"{name}: median {abs(change):.1%} {'slower' if change > 0 else 'faster'} against 11ty on {n} identical sites"
        print(f"- {text}")
        if abs(change) > SPEED_LIMIT:
            print(f"::{'warning' if change > 0 else 'notice'}::{text}", file=sys.stderr)
    return 1 if lost else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
