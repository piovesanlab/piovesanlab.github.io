# Piovesan Lab

Static Astro + TypeScript website. No backend or client framework.

## Development

Use Node.js 22.12+ (an even-numbered release).

```sh
npm ci
npm run dev
```

`npm run check` checks Astro and TypeScript; `npm run build` creates `dist/`; `npm run preview` previews the production build.

## Content

- Add people as Markdown in `src/content/people/`. Required frontmatter: `name`, `role`. Optional: `photo` (public path), `orcid` (full URL), `order` (number).
- Edit the three research directions in `src/data/research.ts`.
- Curate publications in `src/data/selected-publications.json`.
- Edit page text in `src/pages/` and shared styles in `src/styles/global.css`.
- The ensemble figure is an original, illustrative SVG, not a simulation or experimental dataset.

## Deployment

For Cloudflare Pages, connect the repository, set build command `npm run build` and output directory `dist`. No adapter or runtime is required. Set Node.js to a compatible version.

## Editorial follow-up

The site uses the supplied scientific brief. The PI and supplied publication are listed, alongside four members whose roles and portraits were sourced from BioComputingUP (see `public/people/SOURCES.md`). Confirm the current title and group details before publishing. Add confirmed members, selected papers, ORCID, GitHub and direct contact details when available. The University profile is used for contact in the meantime. Funding and teaching details were not supplied.

A complete publication sync is not configured: supply a verified ORCID before adding it. Builds currently work without external publication APIs. Typography uses Google Fonts with local system fallbacks.

## Brand assets

The four supplied logo PNGs are preserved unchanged in `public/brand/`. The header uses `piovesan-lab.png`; the footer uses `piovesan-lab-tagline.png`. Alternate versions are retained for future use. The site palette pairs charcoal text with deep teal accents, turquoise diagram strokes and pale teal backgrounds.
