#!/bin/bash
# Compare two built HTML files ignoring differences that do not change the
# page: asset hashes, Astro's scoped-style ids, and HTML entity spelling.
#   scripts/html-diff.sh before/beliefs.html dist/beliefs.html   (no output = same)
norm() {
  sed -E 's/_astro\/[^"'"'"') ]+/_astro\/X/g; s/data-astro-cid-[a-z0-9]+(="[^"]*")?/cid/g; s/astro-[a-z0-9]{8}/cid/g; s/&quot;/"/g; s/&#39;/'"'"'/g; s/&#x27;/'"'"'/g; s/&amp;/\&/g' "$1" | tr '>' '\n'
}
diff <(norm "$1") <(norm "$2")
