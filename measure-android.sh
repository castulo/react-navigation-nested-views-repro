#!/bin/sh
# Prints how many native views are above the text input of the focused app.
# Usage: ./measure-android.sh [adb serial]
adb ${1:+-s "$1"} shell dumpsys activity top | awk '
  /View Hierarchy:/ { inside = 1; base = -1; next }
  inside && /^ *[A-Za-z0-9_.$]+\{/ {
    match($0, /^ */); indent = RLENGTH
    if (base < 0) base = indent
    if ($0 ~ /ReactEditText/) print "Native views above the input:", (indent - base) / 2
  }'
