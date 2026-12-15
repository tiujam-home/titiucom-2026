// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://titiu.com',
  // Astro's HTML compression drops the line break between text and an inline tag that
  // starts on the next line ("kuului\n<strong>…" became "kuului<strong>…"), gluing words together.
  compressHTML: false,
  integrations: [
    sitemap({
      // The e21 pages are a private portfolio (noindex), so they stay out of the sitemap
      filter: (page) => !/\/(tyonaytteet|en\/work)\/e21\/?$/.test(page),
    }),
  ],
});
