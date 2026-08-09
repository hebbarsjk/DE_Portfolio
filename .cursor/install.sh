#!/usr/bin/env bash
set -euo pipefail

# Idempotent sanity check for required static assets.
for f in \
  index.html \
  css/styles.css \
  js/main.js \
  js/config.js \
  assets/Sudhanva_Hebbar_Resume.pdf
do
  test -f "$f"
done
