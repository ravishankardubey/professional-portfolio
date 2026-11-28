// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL / BASE_PATH are set by the GitHub Pages workflow (from actions/configure-pages),
// so the build matches wherever Pages serves it: the custom domain, or the
// username.github.io/professional-portfolio/ sub-folder before a domain is configured.
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site: process.env.SITE_URL || 'https://ravishankardubey.in',
  base,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  // Console used to live at /console/ before it became the homepage; keep old links working.
  // Redirect targets aren't prefixed with `base` automatically, so add it here.
  redirects: { '/console': base },
  build: { inlineStylesheets: 'always' },
});
