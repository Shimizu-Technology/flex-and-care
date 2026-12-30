#!/bin/sh
set -eu
rule="$PWD/scripts/ignore-build.sh"
testdir=$(mktemp -d)
trap 'rm -rf "$testdir"' EXIT
cd "$testdir"
git init -q
git config user.name Fixture
git config user.email fixture@example.invalid
git commit -qm base --allow-empty
export CACHED_COMMIT_REF=HEAD~1 COMMIT_REF=HEAD
for file in docs/notes.md e2e/check.ts README.md src/main.tsx public/favicon.svg package-lock.json package.json vite.config.ts tsconfig.app.json scripts/write-release.mjs netlify.toml index.html; do
  mkdir -p "$(dirname "$file")"
  echo changed > "$file"
  git add "$file"
  git commit -qm "$file"
  case "$file" in
    docs/*|e2e/*|README.md) sh "$rule" ;;
    *) if sh "$rule"; then echo "Unexpected skip for $file"; exit 1; fi ;;
  esac
done
if CACHED_COMMIT_REF=HEAD sh "$rule" || CACHED_COMMIT_REF= sh "$rule" || COMMIT_REF=missing sh "$rule" 2>/dev/null; then exit 1; fi
echo 'Build input checks passed'
