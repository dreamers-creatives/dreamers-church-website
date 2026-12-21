/**
 * Astro integration: after `astro build`, delete original image files in
 * dist/_astro/ that no built page references.
 *
 * Why: src/lib/images.ts uses import.meta.glob over src/assets/images so pages
 * can look images up by filename. That makes Vite emit EVERY original image,
 * even ones no page shows. Optimised variants (name_hash.webp) and anything
 * referenced from HTML/CSS/JS are kept.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const IMAGE_EXT = /\.(png|jpe?g|webp|avif|gif|svg)$/i;
const TEXT_EXT = /\.(html|css|js|mjs|json|xml|txt|webmanifest)$/i;

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

export default function pruneUnusedImages() {
  return {
    name: 'prune-unused-images',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const assetsDir = path.join(root, '_astro');
        if (!fs.existsSync(assetsDir)) return;
        const files = walk(root);
        const corpus = files
          .filter((f) => TEXT_EXT.test(f))
          .map((f) => fs.readFileSync(f, 'utf8'))
          .join('\n');
        let removed = 0;
        let bytes = 0;
        for (const f of fs.readdirSync(assetsDir)) {
          if (!IMAGE_EXT.test(f)) continue;
          if (corpus.includes(f)) continue;
          const p = path.join(assetsDir, f);
          bytes += fs.statSync(p).size;
          fs.unlinkSync(p);
          removed++;
        }
        logger.info(`removed ${removed} unreferenced original images (${(bytes / 1e6).toFixed(1)} MB)`);
      },
    },
  };
}
