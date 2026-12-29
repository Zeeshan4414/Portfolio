import { test } from 'node:test';
import assert from 'node:assert/strict';
import { putContentSchemas } from '../src/validation/contentSchemas.js';
import { mapZodIssues } from '../src/middleware/validate.js';
import { defaultContent } from '../src/data/defaultContent.js';

const parse = (section, data, extra = {}) => putContentSchemas[section].safeParse({ data, ...extra });

test('array sections accept seeded data (projects/services/experience)', () => {
  for (const section of ['projects', 'services', 'experience']) {
    const result = parse(section, structuredClone(defaultContent[section]));
    assert.equal(result.success, true, `${section}: ${JSON.stringify(result.error?.issues)}`);
  }
});

test('object sections accept seeded data (hero/personal)', () => {
  for (const section of ['hero', 'personal']) {
    const result = parse(section, structuredClone(defaultContent[section]));
    assert.equal(result.success, true, `${section}: ${JSON.stringify(result.error?.issues)}`);
  }
});

test('skills accepts category/items shape, rejects empty list', () => {
  assert.equal(parse('skills', [{ category: 'Frontend', items: ['React.js'] }]).success, true);
  assert.equal(parse('skills', []).success, false);
  assert.equal(parse('skills', [{ category: 'Frontend', items: [] }]).success, false);
});

test('empty array and empty title are rejected with friendly messages', () => {
  assert.equal(parse('projects', []).success, false);
  const result = parse('projects', [{ title: '  ' }]);
  assert.equal(result.success, false);
  const details = mapZodIssues(result.error, 'projects');
  assert.equal(details[0].path, 'data[0].title');
  assert.match(details[0].message, /Project 1: project title is required/);
});

test('wrong shape per section is rejected (object for projects, array for hero)', () => {
  assert.equal(parse('projects', { title: 'x' }).success, false);
  assert.equal(parse('hero', [{ name: 'x' }]).success, false);
  assert.equal(parse('projects', null).success, false);
  assert.equal(parse('hero', null).success, false);
});

test('placeholder and relative links are accepted', () => {
  assert.equal(parse('projects', [{ title: 'A', link: '#' }, { title: 'B', link: '/local' }]).success, true);
  assert.equal(parse('services', [{ title: 'A', description: 'd', link: 'Explore More' }]).success, true);
});

test('unknown seeded fields on array items are preserved', () => {
  const result = parse('projects', [{ title: 'A', tags: ['React'], outcome: 'o', custom: 1 }]);
  assert.equal(result.success, true);
  assert.equal(result.data.data[0].custom, 1);
  assert.deepEqual(result.data.data[0].tags, ['React']);
});

test('personal stats accept numbers and numeric strings, reject negatives/text', () => {
  const ok = parse('personal', { projects: '15', services: 9, clients: 5 });
  assert.equal(ok.success, true);
  assert.equal(ok.data.data.projects, 15);
  assert.equal(parse('personal', { clients: -1 }).success, false);
  assert.equal(parse('personal', { clients: 'five' }).success, false);
});

test('caps: too many items and overlong strings rejected', () => {
  const many = Array.from({ length: 101 }, (_, i) => ({ title: `P${i}` }));
  assert.equal(parse('projects', many).success, false);
  assert.equal(parse('projects', [{ title: 'x'.repeat(201) }]).success, false);
});

test('expectedVersion must be a non-negative integer when present', () => {
  assert.equal(parse('hero', { name: 'A' }, { expectedVersion: 3 }).success, true);
  assert.equal(parse('hero', { name: 'A' }, { expectedVersion: -1 }).success, false);
  assert.equal(parse('hero', { name: 'A' }, { expectedVersion: 1.5 }).success, false);
});
