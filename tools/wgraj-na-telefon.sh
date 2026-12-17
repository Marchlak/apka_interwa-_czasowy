#!/usr/bin/env bash
set -euo pipefail

cd -- "$(dirname -- "$0")/.."
./gradlew :app:assembleDebug
apk=app/build/outputs/apk/debug/app-debug.apk

ssh -T -o BatchMode=yes -o StrictHostKeyChecking=yes desktop '
    set -eu
    adb="$HOME/Android/Sdk/platform-tools/adb"
    if [ ! -x "$adb" ]; then adb=adb; fi

    serial=$("$adb" -d get-serialno)
    if [ "$("$adb" -s "$serial" get-state)" != device ]; then
        echo "Odblokuj telefon i zezwól na debugowanie USB." >&2
        exit 1
    fi

    tmp_apk=$(mktemp --suffix=.apk)
    trap '\''rm -f -- "$tmp_apk"'\'' EXIT
    cat > "$tmp_apk"
    "$adb" -s "$serial" install -r "$tmp_apk"
    "$adb" -s "$serial" shell dumpsys package com.example.gymtracker |
        grep -E "^[[:space:]]*version(Code|Name)="
' < "$apk"
