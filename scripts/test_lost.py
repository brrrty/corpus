#!/usr/bin/env python3
"""Tests for lost.py: python3 -B scripts/test_lost.py"""

import json
import os
import subprocess
import sys
import tempfile
import unittest

SCRIPT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "lost.py")


def site(name, identical=True, building=4, total=4, first=1000, edit=800, ok=True):
    return {
        "slug": f"o__{name}",
        "reference": {"ok": ok},
        "reference_files": 4,
        "compare": {"identical": 4 if identical else 3, "different": 0, "missing": 0 if identical else 1},
        "doctor": {"pages_total": total, "pages_building": building},
        "timing": {"eleventy_native_ms": [1000], "brrrty_host_ms": [first], "brrrty_edit_ms": [edit]},
    }


class Lost(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.dir = tmp.name
        self.listed = ["a", "b", "c"]

    def run_on(self, results, run="1"):
        """One full run's results file, checked against what the last one left."""
        path = lambda name: os.path.join(self.dir, name)
        with open(path("sites.toml"), "w") as f:
            f.write("".join(f'[[site]]\nrepo = "o/{n}"\n' for n in self.listed))
        with open(path(f"run{run}.json"), "w") as f:
            json.dump(results, f)
        return subprocess.run(
            [sys.executable, "-B", SCRIPT, path(f"run{run}.json"), path("last.json"), path("sites.toml"), f"--run={run}"],
            capture_output=True,
            text=True,
        )

    def passes(self, before, after):
        self.assertEqual(self.run_on(before).returncode, 0)
        p = self.run_on(after, "2")
        self.assertEqual(p.returncode, 0, p.stdout + p.stderr)
        return p.stdout + p.stderr

    def fails(self, before, after):
        self.assertEqual(self.run_on(before).returncode, 0)
        p = self.run_on(after, "2")
        self.assertEqual(p.returncode, 1, p.stdout + p.stderr)
        return p.stdout + p.stderr

    def test_a_site_that_stops_being_identical_fails_and_is_named(self):
        out = self.fails([site("a"), site("b"), site("c")], [site("a"), site("b", identical=False), site("c")])
        self.assertIn("::error::o__b was byte-identical and isn't now", out)
        self.assertNotIn("o__a", out)

    def test_two_runs_alike_pass(self):
        runs = [site("a"), site("b", identical=False), site("c")]
        self.assertNotIn("::error::", self.passes(runs, runs))

    def test_the_first_run_only_records(self):
        p = self.run_on([site("a"), site("b"), site("c")])
        self.assertEqual(p.returncode, 0, p.stderr)
        self.assertIn("No earlier run", p.stdout)

    def test_pages_that_built_and_are_refused_fail(self):
        others = [site("a"), site("c")]
        out = self.fails(
            others + [site("b", identical=False, building=3, total=4)],
            others + [site("b", identical=False, building=2, total=4)],
        )
        self.assertIn("o__b built 3 of 4 pages and now builds 2 of 4", out)

    def test_a_config_that_stops_loading_fails(self):
        others = [site("a"), site("c")]
        self.fails(others + [site("b", identical=False)], others + [site("b", identical=False, building=0, total=0)])

    def test_fewer_pages_with_none_newly_refused_pass(self):
        others = [site("a"), site("c")]
        self.passes(
            others + [site("b", identical=False, building=3, total=4)],
            others + [site("b", identical=False, building=2, total=3)],
        )

    def test_a_site_with_no_result_fails(self):
        out = self.fails([site("a"), site("b"), site("c")], [site("a"), site("c")])
        self.assertIn("o__b has no result", out)

    def test_a_site_taken_off_the_list_passes(self):
        self.assertEqual(self.run_on([site("a"), site("b"), site("c")]).returncode, 0)
        self.listed = ["a", "c"]
        self.assertEqual(self.run_on([site("a"), site("c")], "2").returncode, 0)

    def test_a_site_11ty_fails_on_is_checked_again_later(self):
        all_three = [site("a"), site("b"), site("c")]
        out = self.passes(all_three, [site("a"), site("b", identical=False, ok=False), site("c")])
        self.assertIn("Not checked, 11ty didn't build: o__b", out)
        p = self.run_on([site("a"), site("b", identical=False), site("c")], "3")
        self.assertEqual(p.returncode, 1, p.stdout + p.stderr)

    def test_the_run_after_a_failure_compares_with_the_failed_one(self):
        lost = [site("a"), site("b", identical=False), site("c")]
        self.fails([site("a"), site("b"), site("c")], lost)
        self.assertEqual(self.run_on(lost, "3").returncode, 0)

    def test_running_the_same_run_again_still_fails(self):
        lost = [site("a"), site("b", identical=False), site("c")]
        self.fails([site("a"), site("b"), site("c")], lost)
        self.assertEqual(self.run_on(lost, "2").returncode, 1)

    def test_a_slug_that_is_not_on_the_list_never_reaches_the_report(self):
        out = self.passes([site("a")] , [site("a"), {**site("x"), "slug": "::error::`bad`"}])
        self.assertNotIn("bad", out)

    def test_a_median_slowdown_over_3_percent_is_reported_and_passes(self):
        for key, name in (("first", "first build"), ("edit", "build after a content edit")):
            with self.subTest(key):
                self.setUp()
                before = [site(n, first=1000, edit=1000) for n in "abc"]
                after = [site(n, **{"first": 1000, "edit": 1000, key: 1040}) for n in "abc"]
                out = self.passes(before, after)
                self.assertIn(f"::warning::{name}: median 4.0% slower against 11ty", out)
                self.assertEqual(out.count("::warning::"), 1)

    def test_a_median_change_under_3_percent_is_not_reported(self):
        before = [site(n, first=1000, edit=1000) for n in "abc"]
        after = [site("a", first=1020, edit=980), site("b", first=1020, edit=980), site("c", first=2000, edit=100)]
        self.assertNotIn("::warning::", self.passes(before, after))


if __name__ == "__main__":
    unittest.main()
