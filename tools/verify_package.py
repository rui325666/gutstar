#!/usr/bin/env python3
"""Verify an unpacked GUT* release with Python 3.8+ and no dependencies.

Run python tools/verify_package.py from the repository root. This checks the
distribution against its manifest and recomputes one statistic from the
reported medians. It does not rerun or validate the underlying experiments.
"""
import csv
import hashlib
import json
import math
import statistics
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
REQUIRED = {
    "GUTstar.cpp", "GUTstar.h", "CMakeLists.txt", "examples/ted.cpp",
    "tests/ted.cpp", "README.md", "docs/index.html", "docs/paper/GUT.pdf",
}
COMMON = "scene dimensions budget_s planner "
COSTS = "median_initial_cost median_final_cost success_pct"
TABLES = {
    "benchmarks": (160, COMMON + "median_first_s " + COSTS),
    "openrave": (30, COMMON + "median_first_s max_first_s " + COSTS),
    "robots": (9, COMMON + "trials success_pct median_path_cost"),
}


def check(condition, message):
    if not condition:
        raise ValueError(message)


def verify_files():
    """Hash bytes as distributed. Ignore extra local files such as build outputs."""
    manifest = json.loads((ROOT / "manifest.json").read_text(encoding="utf-8-sig"))
    files = manifest.get("files") if isinstance(manifest, dict) else None
    check(isinstance(files, dict) and files, "manifest.json needs a files object")
    required = REQUIRED | {f"docs/data/{name}.csv" for name in TABLES}
    for name in sorted(required):
        check(name in files, f"Missing manifest entry for {name}")
    for name, expected in files.items():
        path = (ROOT / name).resolve()
        check(ROOT in path.parents and not Path(name).is_absolute(), f"Invalid path {name}")
        check(path.is_file() and (name not in required or path.stat().st_size), f"Missing or empty {name}")
        digest = hashlib.sha256()
        with path.open("rb") as stream:
            for block in iter(lambda: stream.read(1024 * 1024), b""):
                digest.update(block)
        check(digest.hexdigest() == expected, f"SHA-256 mismatch for {name}")
    with (ROOT / "docs/paper/GUT.pdf").open("rb") as stream:
        check(stream.read(5) == b"%PDF-", "Invalid manuscript PDF header")
    print(f"Verified SHA-256 for {len(files)} files")


def read_table(name):
    """Preserve reported inf entries and timings, including budget overruns."""
    count, schema = TABLES[name]
    with (ROOT / "docs/data" / f"{name}.csv").open(encoding="utf-8-sig", newline="") as stream:
        reader = csv.DictReader(stream)
        check(reader.fieldnames == schema.split(), f"Wrong columns in {name}.csv")
        rows = list(reader)
    check(len(rows) == count, f"Expected {count} rows in {name}.csv, found {len(rows)}")
    seen = set()
    for index, row in enumerate(rows, 2):
        label = f"{name}.csv line {index}"
        check(None not in row and all(row.values()), f"Malformed row in {label}")
        key = row["scene"], row["dimensions"], row["planner"]
        check(key not in seen, f"Duplicate entry in {label}")
        seen.add(key)
        for field, value in row.items():
            if field not in ("scene", "planner"):
                check(float(value) >= 0, f"Invalid {field} in {label}")
        check(float(row["success_pct"]) <= 100, f"Invalid percentage in {label}")
        if name == "robots":
            check(int(row["trials"]) == 30, f"Unexpected trial count in {label}")
    print(f"{name}.csv: {len(rows)} rows")
    return rows


def mean_reduction(rows):
    """Compare GUT* with the fastest other planner separately in each case."""
    cases = {}
    for row in rows:
        key = row["scene"], row["dimensions"], row["budget_s"]
        cases.setdefault(key, {})[row["planner"]] = float(row["median_first_s"])
    check(len(cases) == 16, "Expected 16 benchmark cases")
    reductions = []
    for key, times in cases.items():
        check(len(times) == 10 and "GUT*" in times, f"Incomplete case {key}")
        baseline = min(t for planner, t in times.items() if planner != "GUT*")
        check(0 < baseline < math.inf and math.isfinite(times["GUT*"]), f"Invalid times in {key}")
        reductions.append(100 * (1 - times["GUT*"] / baseline))
    return statistics.mean(reductions)


if __name__ == "__main__":
    try:
        verify_files()
        tables = {name: read_table(name) for name in TABLES}
        result = mean_reduction(tables["benchmarks"])
        print(f"Mean reduction in median time to first path: {result:.2f}%")
        check(round(result, 2) == 38.91, "Expected 38.91% from the manuscript tables")
    except (OSError, ValueError, csv.Error) as error:
        sys.exit(f"Verification failed: {error}")
