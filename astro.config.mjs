// @ts-check
import { defineConfig } from 'astro/config';
import pruneUnusedImages from './integrations/prune-unused-images.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://dreamerschurch.com',

  // URLs must stay identical to the live Framer site: /beliefs, /give, ... with
  // no trailing slash. `build.format: 'file'` writes dist/beliefs.html (and
  // dist/index.html for "/"), and vercel.json `cleanUrls: true` serves that file
  // at /beliefs and 308-redirects /beliefs.html -> /beliefs. With
  // `trailingSlash: false` in vercel.json, /beliefs/ redirects to /beliefs.
  // Astro's own `trailingSlash: 'never'` makes the dev server and generated
  // links agree with that. (A future src/pages/es/index.astro builds es.html,
  // served at /es, which also matches today's URL.)
  trailingSlash: 'never',
  build: {
    format: 'file',
  },

  integrations: [pruneUnusedImages()],

  image: {
    // Images live in src/assets/images and are optimised by sharp at build time.
    // Allow nothing remote: every asset is self-hosted.
    domains: [],
  },
});
