#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
sdk=${ANDROID_HOME:?Set ANDROID_HOME}
tools="$sdk/build-tools/37.0.0"
platform="$sdk/platforms/android-37.2/android.jar"
kc=${KOTLIN_HOME:?Set KOTLIN_HOME to the Kotlin distribution}
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT
python3 -B generate.py "$out"
compile() {
 java -cp "$kc/lib/*" org.jetbrains.kotlin.cli.jvm.K2JVMCompiler -no-stdlib -no-reflect -jvm-target 1.8 \
   -classpath "$kc/lib/kotlin-stdlib.jar:$platform" "$@"
}
compile src/Dashboard.kt "$out/Defaults.kt" test/Check.kt -d "$out/check.jar"
java -cp "$out/check.jar:$kc/lib/kotlin-stdlib.jar" app.lawnchair.myhome.CheckKt
compile src/*.kt "$out/Defaults.kt" -d "$out/app.jar"
"$tools/aapt2" link -I "$platform" --manifest AndroidManifest.xml -o "$out/base.apk"
"$tools/d8" --min-api 26 --lib "$platform" --output "$out" "$out/app.jar" "$kc/lib/kotlin-stdlib.jar"
(cd "$out" && zip -q base.apk classes*.dex)
"$tools/zipalign" -f 4 "$out/base.apk" "$out/aligned.apk"
keytool -genkeypair -keystore "$out/test.p12" -storepass android -alias debug -keyalg RSA -validity 365 -dname "CN=MyHome Preview"
"$tools/apksigner" sign --ks "$out/test.p12" --ks-pass pass:android --out "$out/preview.apk" "$out/aligned.apk"
"$tools/apksigner" verify --verbose "$out/preview.apk"
mkdir -p build
cp "$out/preview.apk" build/MyHomePreview.apk
