#!/usr/bin/env python3
"""Tests for progress.py: python3 scripts/test_progress.py"""

import csv
import os
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import progress  # noqa: E402

OLD_FIELDS = (
    "date,brrrty,sites,excluded,config,blocked,some,all,identical,"
    "pages_identical,pages_total,walls_open,walls_cleared,walls_new"
)
OLD_ROW = "2026-12-25,0.2.192,202,57,7,7,22,11,98,89498,120504,96,48,7"


def site(slug, eleventy, brrrty, identical=True):
    return {
        "slug": slug,
        "reference": {"ok": True},
        "reference_files": 2,
        "compare": {"identical": 2 if identical else 1, "different": 0 if identical else 1},
        "doctor": {"pages_total": 2, "pages_building": 2},
        "timing": {"eleventy_native_ms": eleventy, "brrrty_host_ms": brrrty},
    }


RESULTS = [
    site("a__slow", [1000, 9000, 1000], [3000, 3000, 100]),  # 3x, by medians
    site("b__bit", [1000], [1500]),  # 1.5x
    site("c__fast", [1000], [500]),  # 0.5x
    site("d__differs", [1000], [9000], identical=False),
    site("e__untimed", [], [900]),
    {**site("f__none", [1], [1]), "timing": None},
]


class Speed(unittest.TestCase):
    def test_row_counts_only_identical_timed_sites(self):
        row = progress.summarize(RESULTS, "2026-12-26")
        self.assertEqual(row["speed_timed"], 3)
        self.assertEqual(row["speed_slower"], 2)
        self.assertEqual(row["speed_median"], "1.50")

    def test_row_without_timings_has_an_empty_median(self):
        row = progress.summarize([site("e__untimed", [], [])], "2026-12-26")
        self.assertEqual((row["speed_timed"], row["speed_median"]), (0, ""))

    def test_untrusted_timings_are_ignored(self):
        for bad in ("12", [True], [-1], ["9"], [0], None, {}):
            row = progress.summarize([site("x__y", bad, [5])], "2026-12-26")
            self.assertEqual(row["speed_timed"], 0, bad)

    def test_old_rows_still_parse_and_stay_empty(self):
        with tempfile.TemporaryDirectory() as d:
            path = os.path.join(d, "history.csv")
            with open(path, "w") as f:
                f.write(OLD_FIELDS + "\n" + OLD_ROW + "\n")
            history = progress.load_history(path)
            history.append(progress.summarize(RESULTS, "2026-12-26"))
            progress.save_history(path, history)
            with open(path, newline="") as f:
                header = f.readline().strip()
                f.seek(0)
                old, new = csv.DictReader(f)
        self.assertEqual(header, OLD_FIELDS + ",speed_timed,speed_slower,speed_median")
        self.assertEqual(old["identical"], "98")
        self.assertEqual((old["speed_timed"], old["speed_median"]), ("", ""))
        self.assertEqual(new["speed_median"], "1.50")

    def test_chart_shows_the_median(self):
        row = progress.summarize(RESULTS, "2026-12-26")
        chart = progress.svg([row])
        self.assertIn("median 1.50x 11ty", chart)
        self.assertIn("2 of 3 slower", chart)

    def test_chart_without_timings_says_nothing_about_speed(self):
        old = dict(zip(OLD_FIELDS.split(","), OLD_ROW.split(",")))
        self.assertNotIn("median", progress.svg([old]))

    def test_slowest_lists_ten_by_ratio(self):
        many = [site(f"s__{i:02}", [1000], [1000 + i * 100]) for i in range(12)]
        many += [site("d__differs", [1], [9000], identical=False), site("bad|`x`", [1], [9000])]
        table = progress.slowest(many)
        rows = [line for line in table.splitlines() if line.startswith("| s__")]
        self.assertEqual(len(rows), 10)
        self.assertEqual(rows[0], "| s__11 | 1.00 s | 2.10 s | 2.10x |")
        self.assertIn("s__02", rows[-1])
        self.assertNotIn("differs", table)
        self.assertNotIn("bad", table)


if __name__ == "__main__":
    unittest.main()
