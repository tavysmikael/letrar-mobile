import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateBundledAudioRegistry } from '../tools/audio/registry.ts';

const assets = [
  { id: 'first', file: 'assets/audio/first.wav' },
  { id: 'second', file: 'assets/audio/second.wav' },
];
test('registry accepts equivalent quoting and formatting without evaluating source', () => {
  for (const quote of ["'", '"']) {
    const entries = assets.map(
      (asset) =>
        `${quote}${asset.id}${quote}: require(${quote}../../../${asset.file}${quote})`,
    );
    assert.deepEqual(
      validateBundledAudioRegistry(
        `export const bundledAudio: Record<string, number> = { ${entries.join(', ')} };`,
        assets,
      ),
      [],
    );
  }
});
test('comments containing IDs and paths cannot stand in for actual resources', () => {
  const comments = assets
    .map((asset) => `// "${asset.id}" ../../../${asset.file}`)
    .join('\n');
  const issues = validateBundledAudioRegistry(
    `${comments}\nexport const bundledAudio = {};`,
    assets,
  );
  assert.equal(issues.length, 2);
  assert.match(issues[0]!, /incorrect static bundle reference/);
});
test('swapping existing recordings between IDs is rejected', () => {
  assert.equal(
    validateBundledAudioRegistry(
      `export const bundledAudio = {
    'first': require('../../../assets/audio/second.wav'),
    'second': require('../../../assets/audio/first.wav'),
  };`,
      assets,
    ).length,
    2,
  );
});
test('an unexpected bundled recording is rejected even without missing assets', () => {
  const issues = validateBundledAudioRegistry(
    "export const bundledAudio = { 'extra': require('../../../assets/audio/extra.wav') };",
    [],
  );
  assert.match(issues[0]!, /absent from the manifest/);
});
test('duplicate object keys cannot silently override a recording', () => {
  assert.throws(
    () =>
      validateBundledAudioRegistry(
        "export const bundledAudio = { 'first': require('a'), 'first': require('b') };",
        assets,
      ),
    /Duplicate audio registry ID/,
  );
});
test('dynamic expressions, spread entries and executable statements are rejected', () => {
  for (const source of [
    "export const bundledAudio = { 'first': require(path) };",
    'export const bundledAudio = { ...other };',
    "export const bundledAudio = {}; throw new Error('must not execute');",
    'export const bundledAudio = createRegistry();',
    'const bundledAudio = {};',
    'export let bundledAudio = {};',
  ])
    assert.throws(
      () => validateBundledAudioRegistry(source, assets),
      /registry|bundledAudio|static/,
    );
});
test('malformed registry syntax is reported explicitly', () => {
  assert.throws(
    () => validateBundledAudioRegistry('export const bundledAudio = {', assets),
    /syntax/,
  );
});
