# Repository guidance

## Scope and design

- Keep changes within this repository.
- Preserve Next.js, Mantine, CSS Modules, and the GitHub Pages static export.
- Use a dark, single-column README layout with monospace typography, thin rules, and text-only navigation. Retain the file bar, working Raw and `robots.txt` links, structured JSON, and crawler checklist.
- Keep the automated-screener satire brief. Present work history, projects, education, certifications, and contact information clearly.
- Review the complete résumé and current project inventory before editing profile content. Use verified claims and describe proprietary work through responsibilities and publicly shareable outcomes. Restore previously removed projects only at the maintainer’s explicit request.
- Generate the homepage and Raw export from the same content source.

## Content inventory

- **Work history:** Software Engineer III at iQor (2026–present), Senior Software Engineer at Jumpcrew (2022–2026), Software Developer at INF Systems and Engineering (2021–2022), and freelance full-stack development (2019–2021).
- **Projects:** Adpost, Military Brands, Z Best Pest, and GGC Materials. Link to public project sites where available.
- **Skills:** Frontend, backend and data engineering, infrastructure and DevOps, applied AI, sales and marketing operations, and technical planning and collaboration.
- **Credentials:** Montclair State University degree, AWS Solutions Architect and Developer associate certifications, University of Helsinki full-stack certification, and freeCodeCamp coursework.
- Keep detailed public profile copy in `app/portfolio.ts`. Verify updates against the résumé and current project sources.

## Change workflow

1. **Inspect and implement.** Review the worktree and relevant sources, then make the smallest complete change locally. Preserve unrelated work.
2. **Verify locally.** Review the diff. For site changes, run `npm test` and `npm run build`, then check the affected output and links. Record the checks and any verification gaps.
3. **Request human validation.** Provide a preview or reproducible review steps. Wait for maintainer sign-off before treating the change as final or publishing it.
4. **Obtain remote approval.** Get separate, explicit approval before each remote Git operation, including `git fetch`, `git ls-remote`, `git pull`, `git push`, and equivalent operations through APIs or other tools. Specify the operation, remote, applicable ref, and expected effect. Approval of local changes or human validation does not authorize remote operations.
5. **Validate publication.** After an approved deployment, verify the live result and return it to the maintainer for final human validation.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
