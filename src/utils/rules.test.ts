import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateContactForm,
  filterProjectsByCategory,
  formatScore,
} from './rules';

test('validateContactForm rejects empty fields', () => {
  const result = validateContactForm({
    name: '',
    email: '',
    message: '',
  });
  assert.equal(result.isValid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.message);
});

test('validateContactForm rejects invalid email and short message', () => {
  const result = validateContactForm({
    name: 'Aryan',
    email: 'not-an-email',
    message: 'short',
  });
  assert.equal(result.isValid, false);
  assert.ok(result.errors.email);
  assert.ok(result.errors.message);
  assert.equal(result.errors.name, undefined);
});

test('validateContactForm passes valid submission', () => {
  const result = validateContactForm({
    name: 'MD Aryan',
    email: 'aryanmd957650@gmail.com',
    message: 'Hello MD Aryan, I would like to discuss an opportunity with you.',
  });
  assert.equal(result.isValid, true);
  assert.equal(Object.keys(result.errors).length, 0);
});

test('filterProjectsByCategory filters correctly', () => {
  const sample = [
    { id: '1', title: 'P1', category: 'AI / ML' },
    { id: '2', title: 'P2', category: 'Web Platform' },
    { id: '3', title: 'P3', category: 'AI / ML' },
  ];

  const all = filterProjectsByCategory(sample, 'All');
  assert.equal(all.length, 3);

  const aiml = filterProjectsByCategory(sample, 'AI / ML');
  assert.equal(aiml.length, 2);

  const web = filterProjectsByCategory(sample, 'Web Platform');
  assert.equal(web.length, 1);
});

test('formatScore formats scores cleanly', () => {
  assert.equal(formatScore('69'), '69%');
  assert.equal(formatScore('69%'), '69%');
  assert.equal(formatScore(''), '');
});
