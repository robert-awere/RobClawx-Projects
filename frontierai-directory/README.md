# Frontier AI

[Live directory](https://www.frontierai.directory/) · [Analysis](https://www.frontierai.directory/articles/) · [Editorial policy](./EDITORIAL.md) · [Contributing](../CONTRIBUTING.md)

A static React 19 and TypeScript application built with Vite and Tailwind CSS. The catalogue ships with the app, so searches and filters run in the browser. Each article also has its own HTML page with a permanent URL, source links and structured data.

## Start here

Run these commands from `frontierai-directory/` with Node.js 24 and npm. If you use nvm, `nvm use` reads [the project version](./.nvmrc).

```sh
npm ci
npm run dev
```

Visit [localhost:3000](http://localhost:3000) or the address Vite prints. The site needs no environment file or database. The test scripts import TypeScript directly with Node, so use the same Node major version as the checks.

## Where a change belongs

| Source | What it controls |
| --- | --- |
| [src/data/models.ts](./src/data/models.ts) | Model facts, providers, capability labels, price display and catalogue review date |
| [src/lib/model-search.ts](./src/lib/model-search.ts) | Search across names, providers, taglines, descriptions, use cases and capability labels |
| [src/App.tsx](./src/App.tsx) | Filters, sorting, model details and the 4 latest articles |
| [src/data/articles.json](./src/data/articles.json) | Dated articles, referenced models and source links |
| [scripts/build-articles.mjs](./scripts/build-articles.mjs) | Publication checks, generated HTML, robots.txt and sitemap |

Search ignores case and treats dashes and whitespace alike. Every term must appear somewhere in the searchable text. A listing can match because its description compares it with another model. Use a vendor filter to narrow the results.

The price sort uses the input rate and a fallback value of 0.05 for missing rates. Self-hosted and subscription entries have different costs. Check the terms on the provider’s site before comparing budgets.

## Verify a change

```sh
npm test
npm run preview
```

The test command runs the following checks in order.

| Command | What it checks |
| --- | --- |
| `npm run lint` | Lint the application entry points, data and search code |
| `npm run check:catalog` | Check IDs, dates, links, capabilities, context sizes, price pairs and distinct source URLs. Print the current counts. |
| `npm run check:search` | Exercise search examples and every model name, provider and capability |
| `npm run build` | Validate and generate articles, type-check the project and create the static site in `dist/` |

Run `npm run check:articles` for a faster editorial pass. It rewrites [public/articles/](./public/articles/), [public/sitemap.xml](./public/sitemap.xml) and [public/robots.txt](./public/robots.txt). These files are tracked. Edit the sources above, then commit regenerated pages alongside the changes. The generator replaces the articles directory, so keep drafts elsewhere.

## Publication

Use `frontierai-directory` as the hosting project root, `npm run build` as the build command and `dist` as the output directory. Serve the result from the domain root. Before publishing, check a model on mobile, open an article directly and verify the sitemap. The canonical host is [www.frontierai.directory](https://www.frontierai.directory/).

The [original import](../archive/README.md) is kept separately for reference.

## License

MIT
