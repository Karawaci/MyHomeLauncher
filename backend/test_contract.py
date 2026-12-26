"""Contract checks for the proposed native layout, independent of Android."""
import json
import unittest
from copy import deepcopy
from contract import ROOT, CATALOG, validate
import yaml

EXAMPLE = yaml.safe_load((ROOT / "backend/launcher.example.yaml").read_text())


class ContractTests(unittest.TestCase):
    def test_example(self):
        validate(EXAMPLE)

    def test_prototype_catalog(self):
        with (ROOT / "dashboard/index.html").open() as html:
            line = next(line for line in html if line.startswith("const config="))
        embedded, _ = json.JSONDecoder().raw_decode(line.removeprefix("const config="))
        self.assertEqual(embedded["cards"], CATALOG["cards"])
        home = EXAMPLE["dashboards"][0]["layouts"]["home"]
        self.assertEqual([(c["type"], c["format"]) for c in home],
                         [(c["id"], c["default_format"]) for c in CATALOG["cards"]])

    def test_repeated_types_are_independent(self):
        model = deepcopy(EXAMPLE)
        layouts = model["dashboards"][0]["layouts"]
        other = dict(layouts["home"][0], id="another-brief", format="bullets")
        layouts["home"].append(other)
        validate(model)
        self.assertEqual(layouts["away"][0]["format"], "compact")

    def test_invalid_edits(self):
        for reason, change in [
            ("default dashboard", lambda m: m.update(default_dashboard="missing")),
            ("card identity", lambda m: m["dashboards"][0]["layouts"]["away"][0].update(id="home-brief")),
            ("card format", lambda m: m["dashboards"][0]["layouts"]["home"][0].update(format="hourly")),
            ("layout", lambda m: m["dashboards"][0]["layouts"].pop("away")),
            ("app count", lambda m: m["app_row"].update(count=9)),
            ("crop", lambda m: next(iter(m["appearance"]["wallpapers"]["cloud"]["crops"].values())).update(zoom=4)),
        ]:
            with self.subTest(reason=reason):
                model = deepcopy(EXAMPLE)
                change(model)
                with self.assertRaisesRegex(ValueError, reason):
                    validate(model)
