/**
 * Content collections.
 *
 * blog: posts for /blog/<slug> (48 English posts exist on the live site; see
 * capture/blog-posts.csv). Posts are added in a later pass as Markdown files in
 * src/content/blog/<slug>.md, where <slug> MUST equal the live URL slug so
 * /blog/<slug> stays identical. Files starting with "_" are ignored.
 * Cover images go in src/assets/images/blog/ and are referenced relatively:
 *   cover: ../../assets/images/blog/abc.png
 * Post pages (src/pages/blog/[...slug].astro) are NOT built yet.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/[^_]*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Publish date as shown on the live site */
      date: z.coerce.date(),
      category: z.string().optional(),
      /** Short text on the /blog card */
      excerpt: z.string().optional(),
      /** Meta description (falls back to excerpt) */
      description: z.string().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog };
