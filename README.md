# Richard Perrotta’s portfolio

[Visit the portfolio](https://perrottarichard.github.io/) · [View the plain-text version](https://perrottarichard.github.io/README.txt)

This portfolio uses the Next.js App Router, TypeScript, Mantine, and CSS Modules. A single content source generates both the README-style homepage and its plain-text Markdown export. GitHub Pages serves both as static files.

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
| [`app/page.tsx`](app/page.tsx) and [`app/page.module.css`](app/page.module.css) | Homepage layout, profile sections, and styles. |
| [`app/FileBar.tsx`](app/FileBar.tsx) | Raw and crawler links, file details, and expandable file previews. |
| [`app/README.txt/route.ts`](app/README.txt/route.ts) | Plain-text output for the homepage’s Raw link. |
| [`app/layout.tsx`](app/layout.tsx) and [`app/robots.ts`](app/robots.ts) | Page metadata, dark color scheme, and crawler rules. |
| [`public/`](public/) | Downloadable résumé and static assets. |
| [`next.config.mjs`](next.config.mjs) | Next.js static export settings. |

Edit profile content in `app/portfolio.ts`. Adding an entry to `portfolioSections` updates both views automatically. The homepage calculates the file bar’s line count and size from the generated `portfolioReadme` text.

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

See [AGENTS.md](AGENTS.md) for content guidelines and the review process. Changes require maintainer sign-off before publication. Each remote Git operation, including reads, requires separate approval.

Set the publishing source in **Settings → Pages** to **GitHub Actions**. The [deploy workflow](.github/workflows/deploy-pages.yml) builds and publishes `out/` after pushes to `main` and can also be run manually from **Actions**.

After deployment, check the live homepage, Raw export, crawler rules, and any changed links before final maintainer review.
