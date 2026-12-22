# Contributing to Frontier AI

A correction is welcome even if you never touch the code. [Open an issue](https://github.com/robert-awere/RobClawx-Projects/issues/new) with the model or article, the current wording, the proposed correction and a dated source. For a price, include the currency, unit, tier and whether the rate applies to input or output.

## Before editing

Read the [editorial policy](./frontierai-directory/EDITORIAL.md). Work from a clean, current copy of `main` on a separate branch. The [development guide](./frontierai-directory/README.md) covers setup.

- **Model facts** belong in [models.ts](./frontierai-directory/src/data/models.ts). Check the provider’s source and search for the model name across other entries. A new release can make a sentence on an older listing misleading.
- **Analysis** belongs in [articles.json](./frontierai-directory/src/data/articles.json). Check the reader’s question, the original publication date and the sources. A dated comparison may legitimately describe a model that has since left the directory.
- **Search or interface changes** should include the query or screen size that exposed the problem. Record the expected result and add a regression check where practical.

## Before sending a pull request

From `frontierai-directory/`, run `npm test`. Review the generated files with `git status --short` and `git diff`. Include new article folders when relevant. Keep credentials, local settings, dependency folders and build output out of the commit.

Describe what a visitor will notice, include the evidence for changed facts and list the checks you ran. For a visual change, show the result on a narrow phone and a desktop. For a search change, include an example that should match and an example that should stay out.
