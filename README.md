# Ravi Shankar Dubey — portfolio

A fully static personal portfolio built with [Astro](https://astro.build), TypeScript and SCSS, and deployed to Firebase Hosting.

**Live site:** https://ravishankardubey.in/

The same content is shown in two designs:

| Design | Live URL | Default theme |
| --- | --- | --- |
| **Console** (default): grotesk + mono type, code-card hero, amber accent | [ravishankardubey.in/](https://ravishankardubey.in/) | Dark |
| **Editorial**: serif display type, warm paper, terracotta accent | [ravishankardubey.in/editorial/](https://ravishankardubey.in/editorial/) | Follows the OS setting |

Both have a light/dark toggle (saved per browser), a mobile menu, and links to each other in the footer. The old `/console/` URL redirects to the homepage. Editorial names the homepage as its canonical page and isn’t in the sitemap, because it repeats the same content.

## Editing content

**All content lives in [`src/data/profile.ts`](src/data/profile.ts).** That covers the bio, experience, projects, skills, education, contact details and each page's SEO title, description and social image. It's typed, so `npm run build` catches a missing or misspelled field.

- "N+ years" is calculated from the career start date (11 Nov 2017) in [`src/utils/years.ts`](src/utils/years.ts). It's computed at build time and recalculated in the browser on every visit, so it stays current without a redeploy.
- Projects marked `featured: true` get the large cards in the Editorial design.
- Section order and nav labels are in [`src/data/sections.ts`](src/data/sections.ts).

If you change your name, role or headline, regenerate the social-preview images and icons:

```sh
npm run og   # writes public/og/*.png, the Apple touch icon and the PNG/ICO favicons (needs Chromium; set CHROMIUM_PATH if it isn't found)
```

## Development

Requires Node 22.12+ (see `.nvmrc`).

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check, then build static HTML into dist/
npm run preview   # serve dist/ locally
```

## What's included

- **Static output**: every route is prerendered HTML. The only JavaScript is a tiny inline theme script plus about 1 KB for the toggle and menu.
- **SEO**: a per-page `<title>`, meta description, canonical URL, Open Graph and Twitter card tags, JSON-LD `WebSite`, `ProfilePage` and `Person` data (homepage only), `sitemap-index.xml` and `robots.txt`.
- **Accessibility**: a skip link, landmarks, one `h1` per page, visible focus rings, 44px touch targets, `aria-pressed`/`aria-expanded` on the toggles, reduced-motion support, and colour contrast that meets WCAG AA in both themes. axe-core reports zero violations on every page, in both themes, at 1440px and 390px.
- **Performance**: self-hosted variable fonts (`@fontsource-variable`) and inlined CSS. Lighthouse (mobile and desktop) scores 99–100 in Performance, Accessibility, Best Practices and SEO on both designs.

## Project layout

```
src/
  data/profile.ts        ← all content
  data/sections.ts       ← section ids + nav labels
  layouts/Base.astro     ← <html>, theme bootstrap, toggle/menu script
  components/            ← Seo, Icon, ThemeToggle
  pages/index.astro      ← Console design (homepage)
  pages/editorial/       ← Editorial design
  pages/404.astro, robots.txt.ts
  styles/                ← base.scss, editorial.scss, console.scss, _mixins.scss
public/                  ← favicon, OG images
scripts/generate-og.mjs  ← renders the OG images and icons
github-pages-redirect/   ← redirects published at the old GitHub Pages address
design/                  ← design mockups (reference only, never deployed)
```

## Deploying (Firebase Hosting)

```sh
nvm use
npm run deploy:firebase
```

This builds for `https://ravishankardubey.in` and deploys to the `professional-portfolio-37578` Firebase project. It needs the [Firebase CLI](https://firebase.google.com/docs/cli), signed in with `firebase login`. Pushing to `main` does **not** update the live site.

`npm run build` also works on any other static host. Set `SITE_URL` and `BASE_PATH` if the site isn't served from the root of `ravishankardubey.in`.

### GitHub Pages

`.github/workflows/deploy.yml` checks the build on every pull request and push to `main`. On `main`, it also publishes [`github-pages-redirect/`](github-pages-redirect/), which sends visitors from the old GitHub Pages address to the live site. Keep Pages turned on so old links keep redirecting.
