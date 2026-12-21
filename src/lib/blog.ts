/**
 * Blog helpers shared by the English and Spanish post pages and indexes.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { blogPosts } from '../data/pages/blog';
import { t, type Lang } from '../i18n';

/** Site path of a post. `id` is the decoded live slug (may contain ’ — – ( )). */
export function postPath(id: string, lang: Lang = 'en'): string {
  return `${lang === 'es' ? '/es' : ''}/blog/${encodeURI(id)}`;
}

/** "May 15, 2026" (en) / "15 de mayo de 2026" (es), as a calendar date (UTC). */
export function formatPostDate(date: Date, lang: Lang = 'en'): string {
  return new Intl.DateTimeFormat(t(lang).blog.dateLocale, {
    year: 'numeric',
    month: lang === 'es' ? 'long' : 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/** Category pill text in the page language (falls back to the stored value). */
export function categoryLabel(category: string, lang: Lang = 'en'): string {
  const map = t(lang).blog.categories as Record<string, string>;
  return map[category] ?? category;
}

const decode = (s: string) => {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
};

/** Live blog-index order (src/data/pages/blog.ts): entry id -> position. */
export const indexOrder = new Map(blogPosts.map((p, i) => [decode(p.slug), i]));

/** Index-card cover (filename) per entry id; differs from the post cover for LEGACY. */
export const cardCover: Record<string, string> = Object.fromEntries(blogPosts.map((p) => [decode(p.slug), p.cover]));

type AnyPost = CollectionEntry<'blog'> | CollectionEntry<'blogEs'>;

/** Posts of one language in the live index order, drafts left out. */
export async function postsInOrder(lang: Lang): Promise<AnyPost[]> {
  const all: AnyPost[] = lang === 'es' ? await getCollection('blogEs') : await getCollection('blog');
  return all
    .filter((p) => !p.data.draft)
    .sort((a, b) => (indexOrder.get(a.id) ?? 999) - (indexOrder.get(b.id) ?? 999) || +b.data.date - +a.data.date);
}

/** "Related Articles": the first three posts of the index order, other than this one (live rule). */
export function relatedFor(id: string, ordered: AnyPost[]): AnyPost[] {
  return ordered.filter((p) => p.id !== id).slice(0, 3);
}
