"""Generate native defaults from the validated design fixtures."""
import json
import sys
from pathlib import Path
import yaml

root = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(root / "backend"))
from contract import validate

model = yaml.safe_load((root / "backend/launcher.example.yaml").read_text())
validate(model)
catalog = yaml.safe_load((root / "dashboard/primary.yaml").read_text())
def quote(value):
    return json.dumps(value, ensure_ascii=False).replace("$", r"\$")
def call(name, args):
    return name + "(" + ", ".join(args) + ")"
def card(item):
    return call("Card", [quote(item[k]) for k in ("id", "type", "format")])
def page(item):
    layouts = [quote(k) + " to " + call("listOf", map(card, cards))
               for k, cards in item["layouts"].items()]
    return call("Page", [quote(item["id"]), quote(item["name"]), call("mapOf", layouts)])
formats = [quote(c["id"]) + " to " + call("setOf", map(quote, c["formats"])) for c in catalog["cards"]]
out = Path(sys.argv[1])
out.mkdir(parents=True, exist_ok=True)
(out / "Defaults.kt").write_text("package app.lawnchair.myhome\n\nval defaults = Dashboard(\n    listOf(\n        " +
    ",\n        ".join(map(page, model["dashboards"])) + "\n    ),\n    " + quote(model["default_dashboard"]) +
    ",\n    mapOf(\n        " + ",\n        ".join(formats) + "\n    )\n)\n")
