# Qi Zhang Academic Website

Academic personal website for [Qi Zhang](https://github.com/QiRebecca), focused on foundation-model agents, adaptive multi-agent systems, LLM post-training, reliable tool use, and AI for scientific discovery.

The site is a static export designed for the GitHub user site `https://qirebecca.github.io`. It uses a restrained editorial design, reusable TypeScript content data, semantic HTML, minimal client-side JavaScript, and a GitHub Actions deployment workflow.

## Local installation

Requirements:

- Node.js 22.13 or newer
- npm 10 or newer

Install the exact locked dependencies:

```bash
npm ci
```

## Local development

Start the development server:

```bash
npm run dev
```

Open the local URL printed in the terminal. Changes to the app and styles are reflected during development.

## Production build and validation

Create the static export:

```bash
npm run build
```

The deployable site is written to `dist/client/`.

Run the full build and static checks:

```bash
npm test
```

The checks confirm that every route and the CV were exported, publication statuses remain separate, required research language is present, template copy is absent, visible prose contains no ampersands, and new-tab links include safe relationship attributes.

Run lint separately:

```bash
npm run lint
```

## Project structure

```text
app/
  components/              Shared navigation, cards, headers, and publication lists
  projects/[slug]/         Statically generated project-detail route
  data.ts                  Research themes, projects, publications, and news
  globals.css              Complete responsive visual system
public/
  assets/pdf/              Public CV
  images/projects/         Verified research figures cropped from source documents
.github/workflows/         GitHub Pages build and deployment
tests/                     Static-output validation
CONTENT_REVIEW.md           Editorial and verification checklist
PROFILE_README.md           Prepared GitHub profile README
REPOSITORY_PRESENTATION.md  Repository pinning and cleanup recommendations
```

## Editing content

Most public content is in [`app/data.ts`](app/data.ts):

- `themes` controls the four research themes.
- `projects` controls project cards and detailed project pages.
- `publications` controls accepted, under-review, and in-preparation sections.
- `news` controls the three-item recent-updates list.

Biography, education, and collaboration wording are in:

- [`app/page.tsx`](app/page.tsx)
- [`app/about/page.tsx`](app/about/page.tsx)
- [`app/research/page.tsx`](app/research/page.tsx)

Before publishing a new claim, record its source or any uncertainty in [`CONTENT_REVIEW.md`](CONTENT_REVIEW.md).

## Editing publications

Publication status is part of the data model and must remain explicit.

1. Open `app/data.ts`.
2. Add the item to exactly one of `publications.accepted`, `publications.review`, or `publications.preparation`.
3. Include only verified authors, venue, year, status, and links.
4. Do not move an item to accepted until acceptance is confirmed.
5. Identify workshop papers as workshop papers.
6. Run `npm test`.

Project pages have a separate `publicationStatus` field. Update both places when a status changes.

## Adding a project

1. Add a new object to `projects` in `app/data.ts`.
2. Use a lowercase hyphenated `slug`.
3. Complete the overview, research question, method, contribution, experimental setting, findings, limitations, publication status, and materials fields.
4. Add only verified public links.
5. Add the slug to the relevant theme's `projectSlugs` list.
6. If a real paper figure is available, add an optimised WebP file under `public/images/projects/` and provide descriptive alt text and a source caption.
7. Add the slug to `projectSlugs` in `tests/rendered-html.test.mjs`.
8. Run `npm test` and inspect desktop and mobile output.

Do not generate a synthetic research diagram. A typographic project card is used automatically when `image` is omitted.

## Replacing or adding a profile photo

The current design intentionally works without a portrait because no verified professional image was supplied.

To add one later:

1. Place a professionally cropped image at `public/images/profile.webp`.
2. Optimise it to roughly 800 by 1000 pixels and keep the file below 250 KB where possible.
3. Add an `<img>` element to the hero in `app/page.tsx` with the path `/images/profile.webp`, explicit dimensions, and the alt text `Qi Zhang`.
4. Add the corresponding grid and mobile styles in `app/globals.css`.
5. Check the 375 px, 768 px, 1024 px, and 1440 px layouts.

Do not use an artificial portrait or silhouette as though it were a real photograph.

## Updating the CV

Replace:

```text
public/assets/pdf/Qi_Zhang_CV.pdf
```

Keep the filename unchanged so all navigation, profile, and metadata links continue to work. Review the PDF for phone numbers or other information before public deployment. Then run:

```bash
npm test
```

## GitHub Pages deployment

The workflow at [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) builds and deploys the static export when `main` is updated. It can also be run manually.

For the user site:

1. Create or use the public repository `QiRebecca/QiRebecca.github.io`.
2. Push this project to its `main` branch.
3. In the repository settings, open **Pages**.
4. Set **Source** to **GitHub Actions**.
5. Open the **Actions** tab and confirm that `Deploy academic website to GitHub Pages` succeeds.
6. Verify `https://qirebecca.github.io` and several nested project routes.

No `basePath` is set because this is a user site at the domain root. The static export uses trailing slashes so nested routes work on GitHub Pages.

## Updating the GitHub profile

No `QiRebecca/QiRebecca` profile repository was present during the audit. Copy [`PROFILE_README.md`](PROFILE_README.md) to `README.md` in a new public repository named exactly `QiRebecca` when ready.

## Troubleshooting GitHub Pages

### The workflow cannot find `dist/client/`

Run `npm run build` locally and confirm that `dist/client/index.html` exists. Check that `next.config.ts` still contains `output: "export"`.

### Nested routes return 404

Confirm that `trailingSlash: true` remains in `next.config.ts` and that the workflow uploads `dist/client`, not the repository root or `dist/server`.

### Styling or images are missing

Use root-relative public paths such as `/images/projects/effectguard.webp`. Do not add a project-site base path to this user-site configuration.

### The PDF link is broken

Confirm the exact case-sensitive path `public/assets/pdf/Qi_Zhang_CV.pdf`, rebuild, and check for `dist/client/assets/pdf/Qi_Zhang_CV.pdf`.

### GitHub Pages displays Jekyll processing errors

Confirm that `public/.nojekyll` exists and is copied to `dist/client/.nojekyll` during the build.

### A dependency install fails in Actions

Use the committed `package-lock.json`, run `npm ci` locally with Node.js 22, and commit lockfile changes whenever `package.json` changes.

## Editorial safeguards

- Accepted papers, manuscripts under review, and work in preparation are never merged.
- Workshop papers are not described as main-conference papers.
- Collaborations are not described as employment.
- The site does not claim formal OATML membership or employment.
- Google Scholar and personal OpenReview links are omitted until verified.
- No analytics, trackers, phone number, or third-party widget is included in the HTML.
- Unresolved claims and missing materials are tracked in `CONTENT_REVIEW.md`, not shown as public TODO text.
