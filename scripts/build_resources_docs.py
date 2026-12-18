"""Validate canonical registries and generate Markdown, never edit generated pages."""
import json
import pathlib
import re
import jsonschema

ROOT = pathlib.Path(__file__).resolve().parents[1]
DATA = ROOT / "resources-data"
OUT = ROOT / "docs" / "generated"
CATEGORIES = "alg stat prob calc la anly golf gdb ml base".split()

def read(name):
    return json.loads((DATA / name).read_text(encoding="utf-8"))

def generate():
    seen = set()
    for kind, files, schema in [
        ("formulas", [p + ".json" for p in CATEGORIES], "formula.schema.json"),
        ("metrics", ["tourcast-metrics.json", "derived-metrics.json"], "metric.schema.json"),
    ]:
        folder = OUT / kind
        folder.mkdir(parents=True, exist_ok=True)
        index = ["# " + kind.title(), ""]
        for filename in files:
            entries = read(filename)
            jsonschema.validate(entries, read(schema))
            for e in entries:
                key = e["id"]
                if not re.fullmatch(r"[A-Z]+-[0-9]{3}", key) or key in seen:
                    raise ValueError("Invalid or duplicate ID: " + key)
                if not re.fullmatch(r"(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)", e["version"]):
                    raise ValueError("Invalid version: " + key)
                seen.add(key)
                index.append(f"- [{key} — {e['title']}]({key}.md)")
                lines = [f"# {key} — {e['title']}", "", "Generated from canonical registry.", ""]
                for field, value in e.items():
                    if field in ("id", "title"):
                        continue
                    lines.extend(["## " + field, "", value if isinstance(value, str) else "```json\n" + json.dumps(value, indent=2, ensure_ascii=False) + "\n```", ""])
                (folder / (key + ".md")).write_text("\n".join(lines), encoding="utf-8")
        (folder / "index.md").write_text("\n".join(index), encoding="utf-8")
if __name__ == "__main__":
    generate()
