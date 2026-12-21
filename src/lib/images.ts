/**
 * Image lookup helpers.
 *
 * All site images live in src/assets/images/ (blog covers in
 * src/assets/images/blog/) under their ORIGINAL Framer filenames, e.g.
 * "wcjlsWSzekrmlLCYUWyVw9rdmE.webp". Astro optimises them at build time.
 *
 * Usage in a page or component:
 *
 *   ---
 *   import { Image, Picture } from 'astro:assets';
 *   import { img, imgMeta, imgFromUrl } from '../lib/images';
 *   const hero = await imgMeta('1reJkX1ug5T9ewd5HOAgiOehDp0.webp'); // when you need width/height
 *   ---
 *   <Image src={img('wcjlsWSzekrmlLCYUWyVw9rdmE.webp')} alt="" widths={[600, 1200]} sizes="(min-width: 1200px) 530px, 100vw" />
 *   <Image src={imgFromUrl('https://framerusercontent.com/images/wcjlsWSzekrmlLCYUWyVw9rdmE.webp?scale-down-to=1024')} alt="" />
 *   <Picture src={hero} formats={['avif', 'webp']} alt="" />
 *
 * Or use the <Img> component (src/components/Img.astro), which accepts either
 * `name` or `url` and picks sensible defaults.
 *
 * The helpers THROW at build time if the file is missing, so a typo fails the
 * build instead of shipping a broken image. Images are loaded lazily, so only
 * the ones a page uses are emitted into dist/.
 */
import type { ImageMetadata } from 'astro';
import { imageMap, publicFileMap } from '../data/asset-map';

type ImageModule = { default: ImageMetadata };

// Lazy glob: only images a page actually uses end up in dist/.
const loaders = import.meta.glob<ImageModule>('/src/assets/images/**/*.{jpg,jpeg,png,webp,avif,gif,svg}');

/** filename ("abc.webp") and relative path ("blog/abc.webp") -> loader */
const byName = new Map<string, () => Promise<ImageModule>>();
for (const [p, load] of Object.entries(loaders)) {
  const rel = p.replace('/src/assets/images/', '');
  byName.set(rel, load);
  const base = rel.split('/').pop()!;
  if (!byName.has(base)) byName.set(base, load);
}

function loaderFor(name: string) {
  const load = byName.get(name) ?? byName.get(name.split('/').pop()!);
  if (!load) throw new Error(`[images] No image named "${name}" in src/assets/images`);
  return load;
}

/**
 * Image by local filename ("abc.webp") or relative path ("blog/abc.webp").
 * Returns the module promise that <Image src> / <Picture src> accept directly.
 */
export function img(name: string): Promise<ImageModule> {
  return loaderFor(name)();
}

/** Same as img() but resolves to the ImageMetadata (width, height, format, src). */
export async function imgMeta(name: string): Promise<ImageMetadata> {
  return (await img(name)).default;
}

/** True if an image with this filename exists. */
export function hasImg(name: string): boolean {
  return byName.has(name) || byName.has(name.split('/').pop()!);
}

/** Strip query string / hash from a live-site URL. */
function cleanUrl(url: string): string {
  return url.split('#')[0].split('?')[0];
}

/** Local filename/path for an ORIGINAL live-site image URL (throws if unknown). */
export function localImageName(url: string): string {
  const clean = cleanUrl(url);
  const rel = imageMap[clean];
  if (rel) return rel;
  const base = clean.split('/').pop() ?? '';
  if (hasImg(base)) return base;
  throw new Error(`[images] No local copy of ${url}`);
}

/**
 * Translate an ORIGINAL live-site image URL (as found in capture/content/*.json
 * or capture/pages/*.html, with or without ?scale-down-to=... / ?width=...)
 * into the local optimisable image (same return type as img()).
 */
export function imgFromUrl(url: string): Promise<ImageModule> {
  return img(localImageName(url));
}

/** Same as imgFromUrl() but resolves to the ImageMetadata. */
export async function imgMetaFromUrl(url: string): Promise<ImageMetadata> {
  return (await imgFromUrl(url)).default;
}

/**
 * Translate an ORIGINAL live-site URL for a non-image file that was copied to
 * public/ (hero MP4, SnapPages MP3/PDFs, OG images) into its local URL path,
 * e.g. "https://storage.snappages.site/GM2QDM/assets/files/Yes-Amen.mp3"
 * -> "/files/Yes-Amen.mp3". Throws if unknown.
 */
export function publicFromUrl(url: string): string {
  const local = publicFileMap[cleanUrl(url)];
  if (!local) throw new Error(`[images] No public copy of ${url}`);
  return local;
}
