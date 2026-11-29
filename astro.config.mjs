// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The live site is https://ravishankardubey.in (Firebase Hosting). Set SITE_URL / BASE_PATH
// only to build for a different address or a sub-folder.
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site: process.env.SITE_URL || 'https://ravishankardubey.in',
  base,
  output: 'static',
  trailingSlash: 'ignore',
  // Editorial names the homepage as its canonical page, so only the homepage belongs in the sitemap.
  integrations: [sitemap({ filter: (page) => !page.includes('/404') && !page.endsWith('/editorial/') })],
  // Console used to live at /console/ before it became the homepage; keep old links working.
  // Redirect targets aren't prefixed with `base` automatically, so add it here.
  redirects: { '/console': base },
  build: { inlineStylesheets: 'always' },
});
