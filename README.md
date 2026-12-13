[![ATLAS-V](assets/ATLAS-V.svg)](https://peterjamarino.com/)

**[Visit the portfolio](https://peterjamarino.com/)** · [Run locally](#run-locally) · [Edit the site](#edit-the-site) · [Deployment](#deployment) · [Changelog](CHANGELOG.md)

ATLAS-V is the source for my personal website. It brings together two homelab projects, [LUMINAL](https://github.com/pjmarz/LUMINAL) and [HELIOS](https://github.com/pjmarz/HELIOS), with the briefs and presentations for Project Lazarus and the Prometheus Initiative.

Astro builds the site as static HTML and CSS. The site uses no analytics, cookies or client-side framework. The theme switch works with JavaScript turned off.

<details>
<summary>Preview the homepage</summary>

[![Dark homepage with Peter’s bio and technical projects](assets/preview.png)](https://peterjamarino.com/)

</details>

## Run locally

Use Node.js 22.23.4 or newer. Both GitHub workflows use 22.23.5.

```sh
cd site
npm ci
npm run dev
```

Open [localhost:4321](http://localhost:4321). To test the production build, stop the dev server and run these commands from the same directory.

```sh
npm run build
npm run preview
```

The build generates the homepage, a 404 page and a sitemap in `site/dist/`. The [PDF check](site/check-pdfs.mjs) then verifies that every initiative PDF is linked from the homepage, starts with a PDF signature and matches the original byte for byte.

## Edit the site

| To change | Start here |
| --- | --- |
| Bio and page sections | [Homepage](site/src/pages/index.astro) |
| Title, role and description | [Site data](site/src/data/site.ts) |
| Projects and their links | [Project data](site/src/data/projects.ts) |
| Briefs and slide decks | [Initiative PDFs](site/public/artifacts/initiatives/) |
| Search and social previews | [Layout](site/src/layouts/Layout.astro) and [share image](site/public/og.png) |
| Fonts and sitemap | [Astro config](site/astro.config.mjs) |

**Adding a project?** Add an entry to the matching array in the project data. For a new brief or deck, put the PDF in the initiative’s folder and add its public path to the entry. Run the build to catch missing links.

## Deployment

**Every push to `main` deploys to Cloudflare Pages**, including README edits. Use a pull request to check the build before publishing.

- [Pull request checks](.github/workflows/ci.yml) install dependencies and build the site for changes targeting `main`.
- [Deployment](.github/workflows/deploy-pages.yml) rebuilds the site and sends `site/dist/` to the `atlas-v` project with Wrangler. It also supports manual runs.
- [Dependabot](.github/dependabot.yml) checks npm packages and GitHub Actions weekly. It groups npm security fixes separately from routine upgrades.

<details>
<summary>Hosting and redirects</summary>

The workflow reads `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` from GitHub repository secrets. Local builds need neither.

The Pages project at `atlas-v.pages.dev` serves **peterjamarino.com**. The www address redirects to the apex. The older spelling, `peterjmarino.com`, keeps the requested path when redirecting. The legacy domain `welcometomarz.net` also points here.

</details>

<details>
<summary>Design and page metadata</summary>

The site starts in dark mode. A checkbox and CSS select the light theme. Astro fetches EB Garamond and Inter from Google at build time so visitors load fonts directly from the site.

Astro generates 1× and 2× versions of the [signature](site/src/assets/sig-black.png). The layout includes Person structured data, Open Graph and Twitter metadata. The 1200 × 630 share image uses the PJM wordmark.

</details>

<details>
<summary>Security headers and public files</summary>

Cloudflare Pages reads the [headers file](site/public/_headers). It sets one year of HSTS with subdomains and preload, disables MIME sniffing and uses a strict cross-origin referrer policy. Camera, microphone, location and browsing topics are disabled.

The content policy allows inline styles and scripts, keeps fonts, frames and forms on the same origin and blocks embedded objects. PDFs open inline. The site also publishes [robots.txt](site/public/robots.txt) and [security.txt](site/public/.well-known/security.txt).

</details>
