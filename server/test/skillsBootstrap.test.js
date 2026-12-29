import { test } from 'node:test';
import assert from 'node:assert/strict';

// Dummy env so importing bootstrapService (which reads env config)
// does not throw; no database is contacted by these tests.
process.env.MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/test';
process.env.JWT_ACCESS_SECRET = process.env.JWT_ACCESS_SECRET || 'test-access-secret-0123456789abcdef';
process.env.JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'test-refresh-secret-0123456789abcdef';

const { skillsFillFilter, isEmptySkillsData } = await import('../src/services/bootstrapService.js');
const { Content } = await import('../src/models/Content.js');

test('skills fill filter survives Mongoose casting (regression: {data: []} became {$in: []})', () => {
  const query = Content.updateOne(skillsFillFilter(), { $set: { data: [{ category: 'X', items: [] }] } });
  query.cast(Content);
  const filter = query.getFilter();
  const serialized = JSON.stringify(filter);
  assert.ok(!serialized.includes('"$in":[]'), `filter must not contain $in: [] (matches nothing): ${serialized}`);
  assert.ok(serialized.includes('"$size":0'), `filter must match empty array via $size: ${serialized}`);
  assert.equal(filter.section, 'skills');
});

test('isEmptySkillsData only treats empty/null/missing as fillable', () => {
  assert.equal(isEmptySkillsData([]), true);
  assert.equal(isEmptySkillsData(null), true);
  assert.equal(isEmptySkillsData(undefined), true);
  // Owner edits must never be overwritten:
  assert.equal(isEmptySkillsData([{ category: 'Frontend', items: ['React.js'] }]), false);
  assert.equal(isEmptySkillsData([{ category: '', items: [] }]), false);
  assert.equal(isEmptySkillsData({}), false);
  assert.equal(isEmptySkillsData('skills'), false);
});
