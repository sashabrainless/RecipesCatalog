import test from 'node:test';
import assert from 'node:assert/strict';
import { resources, filterResources, sortResourcesByTime } from '../src/catalog.js';

test('empty query returns all 6 recipes', () => {
  assert.equal(filterResources(resources, '').length, 6);
});

test('search ignores case and spaces', () => {
  assert.equal(filterResources(resources, ' БОРЩ ')[0].title, 'Борщ український');
});

test('unknown query returns no results', () => {
  assert.deepEqual(filterResources(resources, 'суші'), []);
});

test('sortResourcesByTime sorts ascending by minutes', () => {
  const sorted = sortResourcesByTime(resources, 'asc');
  assert.equal(sorted[0].title, 'Омлет із зеленню');
  assert.equal(sorted[0].minutes, 10);
  assert.equal(sorted[sorted.length - 1].minutes, 90);
});

test('sortResourcesByTime sorts descending by minutes', () => {
  const sorted = sortResourcesByTime(resources, 'desc');
  assert.equal(sorted[0].title, 'Борщ український');
  assert.equal(sorted[0].minutes, 90);
  assert.equal(sorted[sorted.length - 1].minutes, 10);
});