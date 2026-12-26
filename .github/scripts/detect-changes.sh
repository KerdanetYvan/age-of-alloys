#!/usr/bin/env bash
# Reads the list of changed files on stdin (one per line) and prints which builds to run:
#   mod=true|false   the Gradle build of the mod
#   wiki=true|false  the build of wiki-next
# When in doubt (empty list), both are true: a build too many is better than a forgotten one.
set -euo pipefail

mod=false
wiki=false
any=false

while IFS= read -r file; do
  [ -z "$file" ] && continue
  any=true
  case "$file" in
    # The workflow and this script decide what runs: changing them runs everything.
    .github/workflows/build.yml | .github/scripts/detect-changes.sh)
      mod=true
      wiki=true
      ;;
    wiki-next/*)
      wiki=true
      ;;
    # Content the mod build does not read.
    wiki/* | docs/* | .claude/* | .github/ISSUE_TEMPLATE/* | .github/workflows/pages.yml | *.md)
      ;;
    *)
      mod=true
      ;;
  esac
done

if [ "$any" = false ]; then
  mod=true
  wiki=true
fi

echo "mod=$mod"
echo "wiki=$wiki"
