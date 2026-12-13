# Richard Perrotta’s portfolio

A static portfolio for Richard Perrotta, built with Next.js App Router, TypeScript, Mantine, and CSS Modules. The homepage presents the profile in a dark, single-column README layout. GitHub Pages serves the exported files without a running Next.js server. [Visit the portfolio](https://perrottarichard.github.io/).

## Local development

Use the Node.js version pinned in [`.nvmrc`](.nvmrc). If you use nvm, run `nvm install` and `nvm use` from the repository root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000/).

## Maintaining the portfolio

| File | Purpose |
| --- | --- |
| [`app/portfolio.ts`](app/portfolio.ts) | Shared profile, links, capabilities JSON, experience, crawler checklist, and Markdown generation. |
| [`app/page.tsx`](app/page.tsx) and [`app/page.module.css`](app/page.module.css) | Homepage and styles for the file bar, navigation, and profile sections. |
| [`app/README.txt/route.ts`](app/README.txt/route.ts) | Plain-text output for the homepage’s Raw link. |
| [`app/layout.tsx`](app/layout.tsx) and [`app/robots.ts`](app/robots.ts) | Page metadata, dark color scheme, and crawler rules. |
| [`public/`](public/) | Downloadable résumé and static assets. |
| [`next.config.mjs`](next.config.mjs) | Next.js static export settings. |

Edit profile content in `app/portfolio.ts`. If you add a section, render it in `app/page.tsx` and include it in `portfolioReadme` using the same data. The file bar calculates its line count and size from that generated text. This repository README serves as the maintainer guide.

Review the full résumé and current project inventory before rewriting profile content. Verify claims against their sources, describe proprietary work through Richard’s public responsibilities and outcomes, and restore removed projects only at Richard’s direction. Keep the screener joke brief and preserve the monospace layout, text navigation, structured capabilities, and crawler checklist.

When replacing the résumé, put the new PDF in `public/` and update `profile.links` if its filename changes. Check the PDF path in both views.

## Validate a site change

```sh
npm run build
npm test
python3 -m http.server --bind 127.0.0.1 --directory out 8000
```

The build writes the GitHub Pages export to `out/`. The test script checks formatting, ESLint, Stylelint, and TypeScript.

- Open [the exported homepage](http://127.0.0.1:8000/) and use the file bar to check Raw and `robots.txt`.
- Compare [the local Raw export](http://127.0.0.1:8000/README.txt) with the homepage. Check that both show the updated content, that the capabilities block parses as JSON, and that the résumé link resolves. Raw uses absolute URLs, so check the matching résumé path on the local preview for unpublished changes.
- Check that [the local crawler rules](http://127.0.0.1:8000/robots.txt) allow `/` and agree with the file bar. Review the homepage on a narrow screen and check the profile links.

## Review and deploy

Review the local diff and give Richard a preview or exact review steps, plus the results of your checks. Wait for explicit sign-off before marking the change final or publishing. Get separate approval before each remote Git operation, including reads. Identify the exact operation, remote, ref, and expected effect in each approval request.

Set the publishing source in **Settings → Pages** to **GitHub Actions**. The [deploy workflow](.github/workflows/deploy-pages.yml) builds and publishes `out/` after pushes to `main` and can also be run manually from **Actions**.

After an approved deployment, verify the live homepage, Raw and crawler routes, and any changed links. Send the live result to Richard for final validation.
