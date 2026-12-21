/**
 * Content collections.
 *
 * blog: posts for /blog/<slug> (48 English posts exist on the live site; see
 * capture/blog-posts.csv). Posts are added in a later pass as Markdown files in
 * src/content/blog/<slug>.md, with `slug:` in the front matter set to the live
 * URL slug exactly as in capture/blog-posts.csv. Files starting with "_" are
 * ignored.
 *
 * Entry ids (= the /blog/<id> route param) are the live slugs EXACTLY: no
 * slugifying, so ( ) ’ — – stay. The CSV and live hrefs are percent-encoded
 * ("king%E2%80%99s"); the id is the decoded form ("king’s"), which is what the
 * built file is named and what Vercel matches the decoded request path
 * against. Without `slug:` the build fails (schema), so a post can never get
 * a slugified id by accident.
 * Cover images go in src/assets/images/blog/ and are referenced relatively:
 *   cover: ../../assets/images/blog/abc.png
 * Post pages: src/pages/blog/[...slug].astro (template:
 * src/components/blog/BlogPost.astro).
 *
 * blogEs: the Spanish translations for /es/blog/<slug>, in
 * src/content/blog-es/, same file names, same `slug:` (the Spanish URL keeps
 * the English slug, as live), same schema. Every English post must have one.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const makeBlog = (base: string) =>
  defineCollection({
    loader: glob({
      base,
      pattern: '**/[^_]*.{md,mdx}',
      // Exact live slug, never slugified (Astro's default would turn
      // "why-good-friday-still-matters-(especially-in-austin-tx)" into
      // "why-good-friday-still-matters-especially-in-austin-tx").
      generateId: ({ entry, data }) => {
        const raw = typeof data.slug === 'string' && data.slug ? data.slug : entry.replace(/\.(md|mdx)$/, '');
        try {
          return decodeURIComponent(raw);
        } catch {
          return raw;
        }
      },
    }),
    schema: ({ image }) =>
      z.object({
        /** Live URL slug after /blog/, exactly as in capture/blog-posts.csv
         *  (percent-encoded is fine). Required: it becomes the entry id. */
        slug: z.string().min(1),
        title: z.string(),
        /** Publish date as shown on the live site */
        date: z.coerce.date(),
        category: z.string().optional(),
        /** <title> / og:title as on the live post ("Title | Dreamer's Church Austin") */
        seoTitle: z.string().optional(),
        /** Short text on the /blog card */
        excerpt: z.string().optional(),
        /** Meta description (falls back to excerpt) */
        description: z.string().optional(),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        draft: z.boolean().default(false),
      }),
  });

const blog = makeBlog('./src/content/blog');
const blogEs = makeBlog('./src/content/blog-es');

export const collections = { blog, blogEs };
