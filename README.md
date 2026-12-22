# RobClawX Projects

**[Frontier AI](https://www.frontierai.directory/)** is Robert Awere’s searchable guide to AI models. Start with a job you need to do, see which models fit, then read the trade-offs before you switch.

[Explore the directory](https://www.frontierai.directory/) · [Read the comparisons](https://www.frontierai.directory/articles/) · [Run locally](./frontierai-directory/README.md) · [Report a correction](https://github.com/robert-awere/RobClawx-Projects/issues/new)

[![Frontier AI on desktop, showing the search field, capability and vendor filters and the first 2 model listings](./docs/frontier-ai.png)](https://www.frontierai.directory/)

*Directory snapshot from 22 December 2026. The [live catalogue](https://www.frontierai.directory/) has the latest entries.*

## Try a question

| What do you need to decide? | Where to start |
| --- | --- |
| Which coding models can I run myself? | Select **Coding** and **Open weight only**. Check the licence and hardware requirements before committing. |
| Is the cheapest listing the cheapest option for my work? | Sort by **Price, low to high**. Compare input and output rates, then check how many attempts a real task takes. |
| Is it worth switching models? | Open [Model analysis](https://www.frontierai.directory/articles/) for dated comparisons, limitations and sources. |

## Inside the project

| If you want to… | Open |
| --- | --- |
| See what gets listed and why | [Editorial policy](./frontierai-directory/EDITORIAL.md) |
| Correct a price, model detail or comparison | [Contributing guide](./CONTRIBUTING.md) |
| Inspect the source data | [Model catalogue](./frontierai-directory/src/data/models.ts) · [Articles](./frontierai-directory/src/data/articles.json) |
| Understand the search results | [Matching rules](./frontierai-directory/src/lib/model-search.ts) · [Regression tests](./frontierai-directory/scripts/check-search.mjs) |

## Run it locally

Use Node.js 24 and npm. The app lives in a subdirectory.

```sh
git clone https://github.com/robert-awere/RobClawx-Projects.git
cd RobClawx-Projects/frontierai-directory
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm test` from the same directory to check the data, search and production build. No API key, account or database is required.

Maintained by [Robert Awere](https://www.robertawere.com/) · [Project history](https://github.com/robert-awere/RobClawx-Projects/commits/main/)
