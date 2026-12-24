"""Regenerate the offline data script from the release CSVs."""
import csv
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1] / "docs"


def table(name):
    with (root / "data" / (name + ".csv")).open(encoding="utf-8-sig", newline="") as stream:
        return [{k: (v if k in ("scene", "planner") else None if v == "inf" else
                     int(v) if v.isdigit() else float(v)) for k, v in row.items()}
                for row in csv.DictReader(stream)]


def encode(data):
    return json.dumps(data, ensure_ascii=False, indent=1, allow_nan=False)


if __name__ == "__main__":
    script = ("// Aggregate manuscript tables. null represents an infinite median or maximum.\n"
              "const measurements = " + encode(table("benchmarks") + table("openrave")) +
              ";\nconst robots = " + encode(table("robots")) + ";\n")
    (root / "assets/js/data.js").write_bytes(script.encode("utf-8"))

