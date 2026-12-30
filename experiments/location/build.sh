#!/bin/bash
# Run here with Android SDK 35, JDK 17+ and a test keystore outside the repo.
set -eu
src=$PWD
work=$(mktemp -d)
cd "$work"
if [[ -n ${ECJ:-} ]]; then
    java -jar "$ECJ" -1.8 -proc:none -cp "$ANDROID_JAR" -d . "$src/Field.java"
else
    javac --release 8 -cp "$ANDROID_JAR" -d . "$src/Field.java"
fi
"$TOOLS/d8" --min-api 30 --lib "$ANDROID_JAR" dev/myhome/field/*.class
"$TOOLS/aapt" package -M "$src/AndroidManifest.xml" -I "$ANDROID_JAR" -F raw.apk
"$TOOLS/aapt" add raw.apk classes.dex
"$TOOLS/zipalign" 4 raw.apk aligned.apk
"$TOOLS/apksigner" sign --ks "$KEYSTORE" --ks-pass env:STOREPASS --out Field.apk aligned.apk
"$TOOLS/apksigner" verify --verbose Field.apk
echo "$work/Field.apk"
