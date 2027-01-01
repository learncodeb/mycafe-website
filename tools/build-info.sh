#!/usr/bin/env bash
# Writes assets/js/build-info.js with the time of the latest site update.
# The footer shows it as "Last updated: ...".
#  - Runs automatically before every local commit (git pre-commit hook).
#  - Optional: set it as the Cloudflare Pages build command
#    (bash tools/build-info.sh) to stamp the exact commit that is live.
set -e
cd "$(dirname "$0")/.."
if [ -n "$CF_PAGES_COMMIT_SHA" ]; then
  TIME=$(git log -1 --format=%cI 2>/dev/null || date -u +%Y-%m-%dT%H:%M:%SZ)
  COMMIT=$(printf '%s' "$CF_PAGES_COMMIT_SHA" | cut -c1-7)
else
  TIME=$(date -u +%Y-%m-%dT%H:%M:%SZ)
  COMMIT=""
fi
printf '/* Generated automatically by tools/build-info.sh – do not edit. */\nwindow.HAPPYTEA_BUILD = { time: "%s", commit: "%s" };\n' "$TIME" "$COMMIT" > assets/js/build-info.js