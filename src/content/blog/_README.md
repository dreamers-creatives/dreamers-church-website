# Blog posts

Put one Markdown file per post here: `src/content/blog/<slug>.md`, where
`<slug>` is exactly the live URL slug (`/blog/<slug>`). Files whose names start
with `_` (like this one) are ignored by the collection.

Front matter (schema in `src/content.config.ts`):

```yaml
---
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

Source data for the 48 English posts: `capture/blog-posts.csv` and
`capture/content/blog/*.json`.
