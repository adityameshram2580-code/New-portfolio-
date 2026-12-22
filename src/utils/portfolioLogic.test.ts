import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterProjectsByCategory,
  filterReelsByCategory,
  validateContactForm,
  buildMailtoUrl,
  wrapIndex,
} from './portfolioLogic';
import { PORTFOLIO_PROJECTS, REEL_SLOTS } from '../data/portfolioData';

test('filterProjectsByCategory returns all projects for "All"', () => {
  const result = filterProjectsByCategory(PORTFOLIO_PROJECTS, 'All');
  assert.equal(result.length, 7);
});

test('filterProjectsByCategory filters Branding projects accurately', () => {
  const result = filterProjectsByCategory(PORTFOLIO_PROJECTS, 'Branding');
  assert.equal(result.length, 2);
  assert.deepEqual(
    result.map((p) => p.id),
    ['dabur-honey', 'ivory-house-cafe']
  );
});

test('filterReelsByCategory returns matching reel slot', () => {
  const result = filterReelsByCategory(REEL_SLOTS, 'Product Videos');
  assert.equal(result.length, 1);
  assert.equal(result[0].id, 'reel-2');
});

test('validateContactForm rejects empty or invalid submissions', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    company: '',
    projectType: 'Video Editing',
    message: 'Too short',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);
});

test('validateContactForm accepts complete valid submission', () => {
  const valid = validateContactForm({
    name: 'Aarav Kulkarni',
    email: 'aarav@studio.in',
    company: 'Studio Frame',
    projectType: 'Brand Identity',
    message: 'Looking to collaborate on a visual identity project next month.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildMailtoUrl encodes recipient, subject, and body cleanly', () => {
  const url = buildMailtoUrl('riyameshram342002@gmail.com', {
    name: 'Priya Sharma',
    email: 'priya@example.com',
    company: 'Lens Craft',
    projectType: 'Video Editing',
    message: 'Need a 60-second brand launch reel edited.',
  });
  assert.ok(url.startsWith('mailto:riyameshram342002@gmail.com?'));
  assert.ok(url.includes('Video%20Editing'));
  assert.ok(url.includes('Priya%20Sharma'));
});

test('wrapIndex wraps safely in both directions', () => {
  assert.equal(wrapIndex(0, -1, 5), 4);
  assert.equal(wrapIndex(4, 1, 5), 0);
  assert.equal(wrapIndex(2, 1, 5), 3);
  assert.equal(wrapIndex(0, 1, 0), 0);
});
