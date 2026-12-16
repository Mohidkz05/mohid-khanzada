# mohid-khanzada-portfolio

Personal portfolio of Mohid Khanzada, built as a public SEO lab. Astro (static output) on Vercel.

## Run it

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
```

## Add content

| What | Where | Notes |
| --- | --- | --- |
| Project case study | `src/content/projects/<slug>.md` | `order` sets its place on the board |
| SEO experiment | `src/content/lab/<slug>.md` | Status is `scheduled`, `running`, `arrived` or `cancelled`. Never delete a failed one: set it to `cancelled` and write down why. |
| Article | `src/content/writing/<slug>.md` | Shows in RSS and llms.txt automatically |
| Roles and education | `src/data/experience.ts` | |
| Name, email, links | `src/site.config.ts` | |

Every page gets its canonical URL, Open Graph image (`/og/*.png`), sitemap entry and JSON-LD on its own.

## SEO baseline

- Canonical URL on every page, trailing slashes everywhere, one origin set by `SITE_URL`
- `/sitemap-index.xml`, `/robots.txt`, `/rss.xml`, `/llms.txt`
- JSON-LD: `Person` (with `sameAs` to GitHub and LinkedIn), `WebSite`, `ProfilePage`, `BreadcrumbList`, `BlogPosting`, `Article`, `SoftwareSourceCode`
- A 1200 × 630 Open Graph image for each page, rendered at build time with Satori
- Static HTML, self-hosted fonts, no client framework

## Moving to a custom domain

1. Add the domain in Vercel.
2. Set the `SITE_URL` environment variable (for example `https://mohidkhanzada.com`) and redeploy.
3. Add the new domain as a property in Search Console and submit `/sitemap-index.xml` again.

See [`docs/SEO-PLAN.md`](docs/SEO-PLAN.md) for the learning plan.
