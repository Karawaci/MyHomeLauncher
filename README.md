# MyHomeLawnLauncher

A personal Android launcher design for the Galaxy S23. The greeting, dashboard navigation and single app row stay fixed around a scrollable dashboard. Primary inherits a Default layout with Home and Away overrides.

## Start here

- [Interactive HTML prototype](dashboard/index.html) uses sample data and simulated presence. Open it in a browser with JavaScript enabled.
- [Initial MyHomeLauncher architecture](docs/initial-architecture.md) proposes the next design.
- [Earlier product and engineering specification](docs/specification.md) covers the prototype. The [earlier backend notes](docs/backend.md) describe the original preview.
- [Example launcher configuration](backend/launcher.example.yaml) and [contract checks](backend/test_contract.py) describe the first native version.
- [Earlier architecture exploration](docs/architecture.md) preserves the original 15-step design and research.

The [native preview](native/README.md) exercises the Kotlin dashboard model and weather preferences in a standalone Android app. Lawnchair integration, live data and Galaxy S23 testing remain open.

## Research

- [ARIA architecture and hybrid AI routing](docs/aria-architecture.md)
- [ARIA component inventory](docs/aria-components.md) and [repository file index](docs/aria-files.csv)
- [Comparison of Android launchers](docs/launcher-research.md)

## Browser preview, revision 4

Open dashboard/index.html in a modern browser. Tap the small gear after the full date in either greeting size. Appearance starts with Themes, followed by the grouped Background editor when available, then Style. The interactive crop tool replaces the standalone appearance preview. Start with one page. Open Settings → Cards to create, edit, duplicate or export a reusable card. Use Settings → Dashboards or long-press a card header to edit placements. Removing a placement leaves the library card intact. Select Default, Home or Away, then use Add card. Choose a saved card to link it, or use Create and add for a new card. Save commits the session. Settings → Dashboards creates additional pages. Swipe up over the application row or use its chevron for the sample app drawer.

The preview migrates existing v2 placements into a local library when opened on the same origin. Older v1 layouts remain separate. Its JSON backup is for this preview only. Card YAML import and export are available from the library. The inline YAML editor covers card type, format, size and custom text. The provided themes each contain two local wallpaper samples. GitHub imports read a compatible palette only. No account is connected. Sample date, apps, assistant, voice, notifications, media and devices simulate interaction. Some alternative formats share a demonstration view. The complete specification also includes native-only and future features.

Rebuild with Python 3, PyYAML and Pillow using `python dashboard/build.py`. Run `python -B -m unittest discover -s backend` with Playwright and system Chromium for the mobile interaction checks. The browser build includes Lucide icons and js-yaml 4.1.1 with their licenses. See dashboard/backgrounds/README.md for wallpaper sources.
