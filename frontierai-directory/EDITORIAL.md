# FrontierAI editorial rules

## Purpose

Keep the model directory accurate and publish useful analysis about models in the catalog. Integrity is more important than frequency.

## Catalog updates

Add a model only when it is frontier-class, materially changes price/performance, or is a meaningful open-weight release. Update existing entries when verified specifications, pricing, licensing, availability, or benchmark standing changes.

Use primary sources first: official model cards, API/pricing documentation, release notes, repositories, and lab announcements. Independent benchmark claims should link to the benchmark publisher. Never copy a vendor claim as an independent conclusion.

## Articles

- Publish no more than 2 articles in any Monday–Sunday week.
- Publish 1 or 0 when the material does not justify 2.
- Every article must be tied to at least 1 model in `src/data/models.ts`, answer a real reader question, cite at least 2 credible sources, and contain at least 700 substantive words.
- Prefer comparisons, verified price/performance changes, benchmark interpretation, upgrade implications, and practical model selection.
- Do not publish announcement rewrites, generic AI commentary, unsupported predictions, keyword-stuffed copy, or filler created to meet a schedule.
- Distinguish vendor-reported results from independent evaluations. Include limitations and material counter-evidence.

Articles live in `src/data/articles.json`. The build validates editorial minimums and generates crawlable pages under `/articles/`, plus the sitemap. A failed validation means the article must not ship.

## Publication checklist

1. Pull `main` with `git pull --ff-only` and stop if the worktree is not clean.
2. Research the current catalog and recent sources; check existing article titles and angles to avoid duplication.
3. Make only verified, meaningful changes.
4. Update `LAST_UPDATED` only when catalog facts changed. Check older listings that mention the model, too.
5. Run `npm test` from `frontierai-directory/`. This runs lint, catalogue and search checks, and the production build.
6. Review the diff for unsupported claims, accidental deletions, secrets, and generated-page correctness.
7. Commit and push only when checks pass. If nothing meets the bar, make no commit.

## What still needs a reader

A valid URL can point to an outdated price. Check the date, currency, billing unit, model version and tier. Keep vendor results separate from independent evaluations. Follow the links and confirm the evidence supports the wording. Automated checks cannot judge the quality of a source.

For a new comparison, confirm at least 1 named model is in the current catalogue. Preserve the context of earlier articles when a model retires. Date substantive corrections with the article’s `updated` field.
