"""Refresh checksums of the existing release inventory after intentional edits."""
from pathlib import Path
import hashlib
import json

root = Path(__file__).resolve().parents[1]
manifest = root / "manifest.json"
if __name__ == "__main__":
    data = json.loads(manifest.read_text(encoding="utf-8"))
    for name in data["files"]:
        path = (root / name).resolve()
        if root not in path.parents or path == manifest:
            raise ValueError("Unexpected manifest path")
        data["files"][name] = hashlib.sha256(path.read_bytes()).hexdigest()
    manifest.write_bytes((json.dumps(data, indent=2) + "\n").encode("utf-8"))

