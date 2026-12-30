#!/bin/sh
# Netlify skips a build only on exit 0. Unknown history must rebuild.
[ -n "$CACHED_COMMIT_REF" ] && [ -n "$COMMIT_REF" ] || exit 1
[ "$CACHED_COMMIT_REF" != "$COMMIT_REF" ] || exit 1
git diff --quiet "$CACHED_COMMIT_REF^{commit}" "$COMMIT_REF^{commit}" -- \
  src public index.html package.json package-lock.json .npmrc .nvmrc .node-version \
  'tsconfig*.json' 'vite.config.*' '.env*' scripts netlify.toml netlify || exit 1
