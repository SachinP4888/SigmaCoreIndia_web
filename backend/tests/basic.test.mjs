import test from 'node:test';
import assert from 'node:assert/strict';
import { checkCatalog } from '../lib/validate.js';
import { limited } from '../lib/rateLimit.js';

test('accepts a normal product', () => {
  assert.equal(checkCatalog({ name: 'Switch', image: '/images/a.svg' }), '');
});

test('rejects unsafe data', () => {
  assert.notEqual(checkCatalog({ specifications: { $where: 'x' } }), '');
  assert.notEqual(checkCatalog({ image: 'javascript:alert(1)' }), '');
  assert.notEqual(checkCatalog({ file: '//other.site/x.pdf' }), '');
});

test('blocks after too many attempts', () => {
  const req = { headers: new Headers({ 'x-real-ip': '10.0.0.1' }) };
  assert.equal(limited(req, 't', 2), false);
  assert.equal(limited(req, 't', 2), false);
  assert.equal(limited(req, 't', 2), true);
});
