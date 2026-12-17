import test from 'node:test';
import assert from 'node:assert/strict';
import { ROUTES } from './routes';
import { parseDiceNotation } from '../lib/diceEngine';

test('all 7 SEO routes meet strict title (<60 chars) and metaDescription (140-160 chars) bounds', () => {
  assert.equal(ROUTES.length, 7);

  const seenPaths = new Set<string>();
  const seenH1s = new Set<string>();
  const seenTitles = new Set<string>();

  for (const route of ROUTES) {
    assert.ok(!seenPaths.has(route.path), `Duplicate path ${route.path}`);
    seenPaths.add(route.path);

    assert.ok(!seenH1s.has(route.h1), `Duplicate h1 ${route.h1}`);
    seenH1s.add(route.h1);

    assert.ok(!seenTitles.has(route.title), `Duplicate title ${route.title}`);
    seenTitles.add(route.title);

    assert.ok(
      route.title.length > 0 && route.title.length < 60,
      `Title too long (${route.title.length} chars) for ${route.path}: "${route.title}"`
    );

    assert.ok(
      route.metaDescription.length >= 140 && route.metaDescription.length <= 160,
      `Meta description out of 140-160 range (${route.metaDescription.length} chars) for ${route.path}: "${route.metaDescription}"`
    );

    const parsed = parseDiceNotation(route.initialNotation);
    assert.equal(parsed.ok, true, `Route ${route.path} has invalid initialNotation: ${route.initialNotation}`);

    assert.ok(route.howToSteps.length >= 3, `Expected >= 3 howToSteps on ${route.path}`);
    assert.ok(route.probabilityTable.rows.length >= 3, `Expected >= 3 probability rows on ${route.path}`);
    assert.ok(route.whenToUse.length >= 3, `Expected >= 3 use cases on ${route.path}`);
    assert.ok(route.faq.length >= 3 && route.faq.length <= 6, `Expected 3-6 FAQs on ${route.path}`);
  }
});
