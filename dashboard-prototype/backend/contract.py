from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[1]
CATALOG = yaml.safe_load((ROOT / "dashboard/primary.yaml").read_text())
CARDS = {c["id"]: c for c in CATALOG["cards"]}


def require(condition, reason):
    if not condition:
        raise ValueError(reason)


def validate(model):
    require(model["version"] == 1, "version")
    pages = model["dashboards"]
    ids = {p["id"] for p in pages}
    require(len(ids) == len(pages) and "primary" in ids, "dashboard identity")
    names = {p["name"].strip().casefold() for p in pages}
    require("" not in names and len(names) == len(pages), "dashboard name")
    require(model["default_dashboard"] in ids, "default dashboard")
    seen = set()
    for page in pages:
        expected = {"home", "away"} if page["id"] == "primary" else {"standard"}
        require(set(page["layouts"]) == expected, "layout")
        for cards in page["layouts"].values():
            for card in cards:
                require(card["id"] and card["id"] not in seen, "card identity")
                seen.add(card["id"])
                spec = CARDS.get(card["type"])
                require(spec and card["format"] in spec["formats"], "card format")
                if card["type"] in ("calendar", "notes"):
                    source = card.get("source", {})
                    require(source.get("connection") and isinstance(source.get("collections"), list), "source")
                if card["type"] == "notes":
                    require(card.get("filter") in ("pinned", "all"), "notes filter")
    row = model["app_row"]
    require(1 <= row["count"] <= min(8, len(row["shortcuts"])), "app count")
    require(28 <= row["icon_size_dp"] <= 48 and 56 <= row["row_height_dp"] <= 88, "app sizes")
    appearance = model["appearance"]
    require(0 <= appearance["roundness_dp"] <= 32, "roundness")
    for theme in appearance["wallpapers"].values():
        for crop in theme["crops"].values():
            require(0 <= crop["x"] <= 1 and 0 <= crop["y"] <= 1 and 1 <= crop["zoom"] <= 3, "crop")
