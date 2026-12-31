"""Optional Chromium smoke tests. Run with python -m unittest discover -s backend."""
import shutil
import unittest
from pathlib import Path

try:
    from playwright.sync_api import sync_playwright
except ImportError:
    sync_playwright = None


@unittest.skipUnless(sync_playwright and shutil.which("chromium"), "requires Playwright and Chromium")
class BrowserTest(unittest.TestCase):
    def test_weather(self):
        path = Path(__file__).resolve().parents[1] / "dashboard/index.html"
        self.assertLess(path.stat().st_size, 10 * 1024**2)
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
            p = browser.new_page(viewport={"width":360,"height":780}, is_mobile=True, has_touch=True)
            errors = []
            p.on("pageerror", lambda exc: errors.append(str(exc)))
            p.route("**/*", lambda r: r.fulfill(path=path,content_type="text/html")
                    if r.request.is_navigation_request() else r.abort())
            p.goto("http://localhost/")
            p.set_default_timeout(3000)
            for action in ["cancel","save"]:
                p.tap('#page1 [aria-label="weather settings"]')
                self.assertEqual(p.input_value('#temperatureUnit'), 'C')
                p.select_option('#temperatureUnit','F')
                self.assertIn('82°',p.inner_text('.previewBody'))
                p.tap('#cardPopup .'+action)
            p.reload()
            self.assertIn('82°',p.inner_text('#page1'))
            p.tap('#presence')
            self.assertNotIn('82°',p.inner_text('#page1'))
            self.assertIn('Sample forecast · °C',p.inner_text('#page1'))
            self.assertFalse(errors)
            browser.close()
