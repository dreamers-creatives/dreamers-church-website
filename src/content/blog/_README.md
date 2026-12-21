# Blog posts

Put one Markdown file per post here: `src/content/blog/<slug>.md`. Files whose
names start with `_` (like this one) are ignored by the collection.

**The URL comes from `slug:` in the front matter, and it is required.** Copy it
exactly from the `slug` column of `capture/blog-posts.csv` (the part after
`/blog/` on the live site). It is used as-is, never "cleaned up", so these keep
working:

- `why-good-friday-still-matters-(especially-in-austin-tx)` (brackets)
- `kingdom-culture-reflecting-the-king%E2%80%99s-heart` (curly ’)
- `living-in-god%E2%80%99s-peace%E2%80%94no-matter-what` (’ and —)
- `the-mosaic-of-the-church-%E2%80%93-a-new-series-at-dreamer%E2%80%99s-church-in-austin` (–)

Percent-encoded (as in the CSV) or decoded (`king’s`) both work: the entry id
is the decoded slug, e.g. `kingdom-culture-reflecting-the-king’s-heart`, and
the page is built at `/blog/<id>`. A post without `slug:` fails the build.
See `generateId` in `src/content.config.ts`.

Front matter (schema in `src/content.config.ts`):

```yaml
---
slug: "water-baptism-taking-a-powerful-next-step-in-your-spiritual-journey"
title: "Water Baptism: Taking a Powerful Next Step in Your Spiritual Journey"
date: 2025-06-01
category: "Next Steps"
excerpt: "Short text shown on the /blog card."
description: "Meta description."
cover: ../../assets/images/blog/<cover-file>.png
coverAlt: ""
draft: false
---
```

The 48 English posts were imported from the live-site capture by
`python3 scripts/import-blog.py` (do not re-run it once posts have been
edited by hand: it overwrites them). Front matter also has `seoTitle` (the
page title as live). The Spanish copy of each post lives in
`src/content/blog-es/` with the same file name and `slug:`.

**Adding a new post:** add the Markdown file here, its Spanish copy in
`../blog-es/`, put the cover in `src/assets/images/blog/`, and add a card to
`src/data/pages/blog.ts` (that list sets the /blog order and "Related
Articles").
