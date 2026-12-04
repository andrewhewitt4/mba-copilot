import { test } from 'node:test';
import assert from 'node:assert/strict';
import { caseFolder, caseTitle, daySeed, pickFeatured, refresherQuestion } from './featured.ts';

const docs = ['a', 'b', 'c', 'd', 'e', 'f'].map((id) => ({ id, filename: `${id}.pdf` }));

test('a case title drops folders and the extension and spaces out the name', () => {
  assert.equal(caseTitle('Finance/Week 3/Apple_Case-2024.pdf'), 'Apple Case 2024');
  assert.equal(caseTitle('Tesla.docx'), 'Tesla');
});

test('a name with no usable title falls back to the stored path', () => {
  assert.equal(caseTitle('.pdf'), '.pdf');
});

test('the folder line names the folders, or nothing at the top level', () => {
  assert.equal(caseFolder('Finance/Week 3/Apple.pdf'), 'Finance / Week 3');
  assert.equal(caseFolder('Apple.pdf'), null);
});

test('the same seed always features the same documents', () => {
  assert.deepEqual(pickFeatured(docs, 42), pickFeatured(docs, 42));
});

test('the pick does not depend on the order the documents arrive in', () => {
  assert.deepEqual(pickFeatured(docs, 42), pickFeatured([...docs].reverse(), 42));
});

test('three documents are featured, all different, all real', () => {
  const pick = pickFeatured(docs, 7);
  assert.equal(pick.length, 3);
  assert.equal(new Set(pick.map((d) => d.id)).size, 3);
  for (const d of pick) assert.ok(docs.includes(d));
});

test('with fewer documents than places, every document is featured', () => {
  assert.equal(pickFeatured(docs.slice(0, 2), 1).length, 2);
  assert.deepEqual(pickFeatured([], 1), []);
});

test('shuffling (a new seed) eventually features a different set', () => {
  const first = pickFeatured(docs, 1).map((d) => d.id).join();
  const changed = [2, 3, 4, 5, 6].some((s) => pickFeatured(docs, s).map((d) => d.id).join() !== first);
  assert.ok(changed);
});

test('the day seed is the same all day and moves on at local midnight', () => {
  assert.equal(daySeed(new Date(2026, 11, 4, 0, 1)), daySeed(new Date(2026, 11, 4, 23, 59)));
  assert.equal(daySeed(new Date(2026, 11, 5, 0, 1)) - daySeed(new Date(2026, 11, 4, 12)), 1);
});

test('the refresher question names the case', () => {
  assert.match(refresherQuestion('Apple Case'), /"Apple Case"/);
});
