# Repository guidance

## Scope and design

- Make changes in this repository. Use `mangolatte-v3` as a read-only reference.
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
