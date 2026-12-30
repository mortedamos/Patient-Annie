#!/bin/sh
# Builds the game and replaces the public copy on GitHub Pages (the gh-pages branch).
set -e
cd "$(dirname "$0")/.."
npx vite build
touch dist/.nojekyll
root=$(git rev-parse --show-toplevel)
index=$(mktemp -u)
export GIT_INDEX_FILE="$index"
git --work-tree=dist --git-dir="$root/.git" add -A -f .
tree=$(git --git-dir="$root/.git" write-tree)
rm -f "$index"
unset GIT_INDEX_FILE
# one commit with no history, so old builds do not pile up in the repo
commit=$(git commit-tree "$tree" -m "Patient Annie, finished game from $(git rev-parse --short HEAD)

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>")
git ls-tree -r --name-only "$tree" | head -3
git push -f origin "$commit:refs/heads/gh-pages"
