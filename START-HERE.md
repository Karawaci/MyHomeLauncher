# MyHome source handover

[Data-Oriented Architecture and Computational Development](docs/data-oriented-architecture.md)

Read MyHome-Handover.md for research context. Each directory is independent. Keep the two archived backend versions separate.

* The repository root contains the MyHomeLauncher working source, including the newer Atlas files. See README.md for the .NET 10 preview check. Open docs/atlas/MyHome-Atlas.html offline.
* From experiments/atlas run python3 evaluation.py and python3 delayed.py with Python 3.12. Evaluation regenerates evaluation.csv. Compare stdout to the corresponding results files. Replay timings vary.
* experiments/location contains the Android Field experiment. Its build.sh needs SDK 35, JDK 17+, ANDROID_JAR, TOOLS, KEYSTORE and STOREPASS. Supply your own test signing credentials locally.
* dashboard-prototype contains the earlier web dashboard and contract tests. See its README.md.
* android-foundation contains the earlier Kotlin viewer and its matching backend. See native/README.md. Run python3 -m unittest test_contract from either backend directory with PyYAML installed.
* earlier-experiments contains historical research scripts and results.

This snapshot omits Git history, local signing material, compiled apps and personal inputs. It does not implement all proposed Atlas capabilities.
