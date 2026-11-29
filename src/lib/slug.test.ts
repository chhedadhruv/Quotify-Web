import assert from 'node:assert/strict';
import { test } from 'node:test';
import { clip, slugify } from './slug.ts';

test('slugify folds accents and punctuation', () => {
  assert.equal(slugify('Gabriel García Márquez'), 'gabriel-garcia-marquez');
  assert.equal(slugify('Famous Quotes'), 'famous-quotes');
  assert.equal(slugify('  C. S. Lewis! '), 'c-s-lewis');
});

test('clip leaves short text alone and cuts long text at a word', () => {
  assert.equal(clip('Short text.', 50), 'Short text.');
  const out = clip('The quick brown fox jumps over the lazy dog and keeps running far away', 40);
  assert.ok(out.length <= 40);
  assert.ok(out.endsWith('…'));
  assert.ok(!out.slice(0, -1).endsWith(' '));
});
