import assert from 'node:assert/strict'
import { CATEGORY_LABELS, LAST_UPDATED, MODELS, PROVIDERS } from '../src/data/models.ts'
import articles from '../src/data/articles.json' with { type: 'json' }

function checkDate(value, label) {
  const date = new Date(value)
  assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(date.getTime())
    && date.toISOString().slice(0, 10) === value, label + ': invalid date ' + value)
}

function checkLink(value, label) {
  assert.ok(URL.canParse(value) && new URL(value).protocol === 'https:', label + ': expected an HTTPS URL')
}

checkDate(LAST_UPDATED, 'LAST_UPDATED')
assert.ok(MODELS.length, 'Empty catalogue')
const ids = new Set()
for (const model of MODELS) {
  const { id, name, provider, released, category, pricing, context, website } = model
  assert.ok(typeof id === 'string' && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(id), 'Invalid ID for ' + name)
  assert.ok(!ids.has(id), 'Duplicate model ID: ' + id)
  ids.add(id)
  assert.ok(name.trim() && provider.trim(), id + ': missing model name or provider')
  checkDate(released + '-01', id)
  checkLink(website, id)
  assert.ok(category.length && category.every(c => Object.hasOwn(CATEGORY_LABELS, c))
    && new Set(category).size === category.length, id + ': missing, repeated or unknown capability')
  assert.ok(context === null || (Number.isSafeInteger(context) && context > 0), id + ': invalid context')
  const prices = [pricing.input, pricing.output]
  assert.ok(prices.every(p => p === null) || prices.every(p => Number.isFinite(p) && p >= 0),
    id + ': provide 2 non-negative token prices or 2 nulls')
}

// Historical guides can still refer to retired models. Check relevance during editorial review.
for (const article of articles) {
  checkDate(article.published, article.slug)
  if (article.updated != null) {
    checkDate(article.updated, article.slug)
    assert.ok(article.updated >= article.published, article.slug + ': revision precedes publication')
  }
  const sources = new Set()
  for (const { url } of article.sources) {
    checkLink(url, article.slug)
    const source = new URL(url)
    source.hash = ''
    sources.add(source.href)
  }
  assert.ok(sources.size >= 2, article.slug + ': need at least 2 distinct source URLs')
}
console.log(`${LAST_UPDATED} · ${ids.size} models · ${PROVIDERS.length} providers · ${MODELS.filter(m => m.openWeight).length} open-weight models · ${articles.length} articles`)
