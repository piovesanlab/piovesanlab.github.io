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

- Add people as Markdown in `src/content/people/`. Required frontmatter: `name`, `role`. Optional: `funding`, `photo` (public path), `linkedin` and `orcid` (full URLs), and `order` (number).
- Edit the three research directions in `src/data/research.ts`.
- Curate publications in `src/data/selected-publications.json`.
- Edit page text in `src/pages/` and shared styles in `src/styles/global.css`.
- The ensemble figure is an original, illustrative SVG, not a simulation or experimental dataset.

## Deployment

The `.github/workflows/publications-and-deploy.yml` workflow builds and deploys to GitHub Pages on pushes to `main`, manual runs, and changes found by the monthly publication sync. In the repository’s **Settings → Pages**, select **GitHub Actions** as the source. Commit and push the workflow to `main` to activate it. The workflow uses the built-in `GITHUB_TOKEN`; no personal token or ORCID secret is needed. Repository rules must permit the workflow to commit the publication snapshot to `main`.

The ORCID sync runs on the first day of each month at 05:23 UTC (07:23 in summer / 06:23 in winter in Italy). Manual workflow runs also refresh publications. Pushes deploy the saved list. GitHub may delay scheduled runs. Public repositories can have scheduled workflows disabled after 60 days without repository activity; re-enable the workflow in Actions if that happens.

The same run deploys the built site because commits made with `GITHUB_TOKEN` do not trigger another push workflow. Failed syncs retain the checked-in data and emit a workflow warning. Failed checks or builds prevent commits and deployment. To retry a deployment, use **Actions → Sync publications and deploy → Run workflow**.

If hosting on Cloudflare Pages instead, keep the sync/build job and replace the GitHub Pages upload/deploy steps with the Cloudflare deployment integration.

Typography uses Google Fonts with local system fallbacks.

## Automatic publications

The publications page keeps the curated feature and displays public works from [Damiano Piovesan’s ORCID](https://orcid.org/0000-0001-8210-2390), grouped by year. This includes preprints and reflects ORCID coverage, not necessarily every publication ever authored.

Run `npm run sync:publications` to refresh `src/data/orcid-publications.json` manually. Ordinary builds use that saved snapshot and do not require ORCID to be online. The monthly workflow fetches the public API, chooses the preferred summary from each work group, deduplicates by DOI, and commits only when publication data changes. The displayed update date records the last data change. Empty or malformed responses fail without overwriting the saved list. `npm test` checks normalization, duplicate handling, and failure recovery.

## Static assets

Site images and documents are served from `public/`, including team portraits, institutional and project logos, the PI’s CV, and the Highly Cited Researchers ribbon. Keep any file referenced by a page or content entry in this directory and commit it so it is available after a fresh clone and deployment. The original lab logo variants are preserved in `public/brand/`; the shared header and footer use `piovesan-lab-alternate.png`.
