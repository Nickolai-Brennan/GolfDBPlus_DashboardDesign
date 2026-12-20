// File: tests/database-contract.test.mjs
// Offline contract checks: no live database, credentials or network required.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';

const schema = JSON.parse(readFileSync(new URL('../contracts/dashboard-api-v1.schema.json', import.meta.url), 'utf8'));
const required = ['data', 'source', 'as_of', 'coverage', 'model_version', 'status', 'errors'];

test('dashboard envelope contract declares all required fields', () => {
  assert.deepEqual([...schema.required].sort(), [...required].sort());
  assert.equal(schema.additionalProperties, false);
  for (const field of required) {
    assert.ok(schema.properties[field], `Missing ${field} contract`);
  }
});

test('source identity locks backend namespace and requires revision slot', () => {
  const source = schema.properties.source;
  assert.equal(source.properties.system.const, 'golfdb_plus');
  assert.ok(source.required.includes('dataset'));
  assert.ok(source.required.includes('revision'));
  assert.equal(source.additionalProperties, false);
});

test('coverage and status make incomplete data distinguishable', () => {
  const coverage = schema.properties.coverage;
  assert.ok(coverage.required.includes('observed'));
  assert.ok(coverage.required.includes('expected'));
  assert.equal(coverage.properties.observed.minimum, 0);
  assert.ok(schema.properties.status.enum.includes('partial'));
  assert.ok(schema.properties.status.enum.includes('unavailable'));
  assert.ok(schema.properties.status.enum.includes('error'));
});
