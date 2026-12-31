#!/usr/bin/env bash
set -euo pipefail
cd "${1:?Pass the Lawnchair checkout directory}"
host=bb26b7190ea40cc663a8e8f404b4d64bc2fa44fc
ui=platform_frameworks_libs_systemui
check_revision() {
  local actual
  actual=$(git -C "$1" rev-parse HEAD)
  if [[ "$actual" != "$2" ]]; then
    echo "$1 expected $2, found $actual" >&2
    exit 1
  fi
  git -C "$1" diff --exit-code --stat HEAD --
  echo "$1 verified at $actual"
}
check_revision "$ui" "$(git rev-parse "$host:$ui")"
check_revision . "$host"
grep -q 'class LawnchairLauncher' lawnchair/src/app/lawnchair/LawnchairLauncher.kt
