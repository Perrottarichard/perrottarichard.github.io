# Richard Perrotta’s portfolio

A Next.js and Mantine portfolio published at [perrottarichard.github.io](https://perrottarichard.github.io/).

## Local development

Use the Node.js version in `.nvmrc`, then install dependencies and start the development server.

```sh
npm ci
npm run dev
```

Run `npm test` for formatting, lint, and TypeScript checks.

## Static build and deployment

```sh
npm run build
python3 -m http.server --bind 127.0.0.1 --directory out 8000
```

Open `http://127.0.0.1:8000/` to preview the export.

In the repository’s **Settings → Pages**, set the source to **GitHub Actions**. The deploy workflow publishes `out/` on pushes to `main` and can also be run manually from the Actions tab.
