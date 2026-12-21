/**
 * Blog index wording (src/components/pages/blog/BlogIndexPage.astro).
 * Post titles come from the posts themselves (src/content/blog, blog-es).
 */
import type { Lang } from '../index';
import type { Widen } from '../en';

const en = {
  /** H1, one entry per word (first navy, the rest orange), as live. */
  title: ["DREAMER'S", 'CHURCH', 'BLOG'],
  heroAlt: 'A cup of coffee, notebooks, a pen and a tablet on a wooden table',
  listLabel: 'Blog posts',
} as const;

const es: Widen<typeof en> = {
  title: ['BLOG', 'DE', "DREAMER'S", 'CHURCH'],
  heroAlt: 'Una taza de café, cuadernos, una pluma y una tableta sobre una mesa de madera',
  listLabel: 'Artículos del blog',
};

export const blogIndexCopy: Record<Lang, Widen<typeof en>> = { en, es };
