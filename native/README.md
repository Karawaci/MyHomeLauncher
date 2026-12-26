# MyHome Preview

Install the debug APK as an ordinary app. It requests no permissions and leaves the default Home app unchanged. Presence is manual. Weather uses sample data. The other card rows show the resolved layout only.

## Build and check

From the repository root, use Python 3.10+ with PyYAML, Java 21, Kotlin 2.1.21 and the Android SDK with platform android-37.2 and build tools 37.0.0. Set ANDROID_HOME and KOTLIN_HOME to the SDK and Kotlin distribution roots. Install Playwright and system Chromium for the optional browser test. The build also needs zip.

    python3 -B -m unittest discover -s backend -v
    native/build.sh

The generator validates backend/launcher.example.yaml against dashboard/primary.yaml and emits Kotlin page, card and format defaults at build time. Dashboard.kt resolves presence and validates stored weather preferences independently of Android. PreviewActivity owns the sample UI and SharedPreferences. The build runs the Kotlin checks before packaging and verifying native/build/MyHomePreview.apk. Each build uses a temporary signing key. Replacing a previous preview requires uninstalling it, which clears preferences.

On the S23, check system bar clearance with three-button navigation. Change the Home weather format and units, switch to Away and confirm the defaults remain independent. Return Home and reopen the app to check persistence. Verify that the second page has an empty state.

## Lawnchair baseline

Use a separate checkout with JDK 21 and the SDK versions requested by upstream.

    git clone --no-checkout https://github.com/LawnchairLauncher/lawnchair.git ../lawnchair
    git -C ../lawnchair checkout --detach bb26b7190ea40cc663a8e8f404b4d64bc2fa44fc
    git -C ../lawnchair submodule update --init --recursive
    native/check-host.sh ../lawnchair
    (cd ../lawnchair && ./gradlew assembleLawnWithQuickstepGithubDebug)

The script checks tracked changes and the pinned host and SystemUI revisions. Run it before modifying the host. The next integration step is to mount the dashboard inside LawnchairLauncher’s workspace using the same Kotlin model. Keep the existing app drawer, system navigation and Home intent handling in Lawnchair. Verify the unmodified host on the target device first.
