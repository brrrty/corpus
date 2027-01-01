# Brrrty corpus

`sites.toml` lists public 11ty sites, each pinned to a commit, that Brrrty is tested against.
`.github/workflows/corpus.yml` clones each site inside a GitHub runner, builds it with 11ty and Brrrty (`cargo xtask corpus`), and diffs the outputs.
Run it from the Actions tab (pick a brrrty ref, optionally one site); it also runs daily on main. Each full run on main updates the compatibility chart (`progress/compat.svg`, history in `progress/history.csv`, with build speed against 11ty on the identical sites: Brrrty's first build, which runs the order check, and its build after a content edit, as two numbers, wall state in `progress/walls.json`) on the `progress` branch, which brrrty's README shows.
That run then fails, naming the site, if a site that was byte-identical in the previous full run isn't now, or if pages that built are refused (`scripts/lost.py`, state in `progress/last.json`); it also reports a median change over 3% in build time against 11ty.
The merged `corpus.json` and `report.md` are in the run's `corpus-results` artifact, kept for one day; the report ends with the ten slowest identical sites. Test the scripts with `python3 -B scripts/test_progress.py` and `python3 -B scripts/test_lost.py`. No caches, no secrets: site jobs run third-party code. No site code is ever committed here.
