import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Content } from '../src/models/Content.js';
import { putSection } from '../src/services/contentService.js';

// In-memory stand-in for the Mongoose model: verifies the compare-and-set
// logic without a database. Real Mongo atomicity is by findOneAndUpdate.
function fakeDb(initial) {
  const store = new Map(initial ? [[initial.section, { ...initial }]] : []);
  Content.findOneAndUpdate = (filter, update, options = {}) => ({
    lean: async () => {
      const doc = store.get(filter.section);
      if (doc && (filter.version === undefined || doc.version === filter.version)) {
        if (update.$set) Object.assign(doc, update.$set);
        if (update.$inc) doc.version += update.$inc.version;
        return { ...doc };
      }
      if (!doc && options.upsert) {
        const created = { section: filter.section, version: 1, ...(update.$setOnInsert || {}), ...(update.$set || {}) };
        if (update.$inc && !update.$setOnInsert) created.version = 1;
        store.set(filter.section, created);
        return { ...created };
      }
      return null;
    },
  });
  Content.findOne = (filter) => ({ lean: async () => (store.get(filter.section) ? { ...store.get(filter.section) } : null) });
  return store;
}

test('matching expectedVersion saves and increments version', async () => {
  fakeDb({ section: 'projects', data: [], version: 3 });
  const doc = await putSection('projects', [{ title: 'A' }], 'admin1', 3);
  assert.equal(doc.version, 4);
  assert.equal(doc.data[0].title, 'A');
});

test('stale expectedVersion returns 409 with current version, data untouched', async () => {
  const store = fakeDb({ section: 'projects', data: [{ title: 'New' }], version: 5 });
  await assert.rejects(putSection('projects', [{ title: 'Stale' }], 'admin1', 3), (err) => {
    assert.equal(err.status, 409);
    assert.equal(err.code, 'CONFLICT');
    assert.equal(err.currentVersion, 5);
    return true;
  });
  assert.equal(store.get('projects').data[0].title, 'New');
});

test('absent expectedVersion keeps legacy upsert behaviour', async () => {
  fakeDb(null);
  const doc = await putSection('hero', { name: 'A' }, 'admin1', undefined);
  assert.equal(doc.data.name, 'A');
});

test('expectedVersion 0 creates an unseeded section', async () => {
  fakeDb(null);
  const doc = await putSection('skills', [{ category: 'F', items: ['React'] }], 'admin1', 0);
  assert.equal(doc.version, 1);
});
