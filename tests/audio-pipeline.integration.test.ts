import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve, join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { format } from 'prettier';
import { audioManifestSchema } from '../src/content/schema.ts';

const pipeline = resolve('tools/audio/pipeline.ts');
test('pipeline rejects missing resources, imports real-format files and preserves reviewed source files', async () => {
  const folder = await mkdtemp(join(tmpdir(), 'letrar-audio-pipeline-'));
  const run = (...args: string[]) =>
    spawnSync(process.execPath, [pipeline, ...args], {
      cwd: folder,
      encoding: 'utf8',
    });
  try {
    await mkdir(join(folder, 'src/content'), { recursive: true });
    await mkdir(join(folder, 'src/core/audio'), { recursive: true });
    await writeFile(
      join(folder, 'src/content/onboarding.json'),
      JSON.stringify({
        version: 1,
        locale: 'pt-BR',
        instructions: [
          {
            id: 'test-instruction',
            role: 'instruction',
            objective: 'Test fixture only',
            text: 'Gravação apenas de teste.',
          },
        ],
      }),
    );
    await writeFile(
      join(folder, 'src/content/audio-manifest.json'),
      JSON.stringify({ version: 1, assets: [] }),
    );
    await writeFile(
      join(folder, 'src/core/audio/bundled-audio.ts'),
      'export const bundledAudio = {};',
    );
    assert.equal(run('validate').status, 1);
    assert.match(run('validate').stderr, /missing recording/);
    assert.equal(run('check').status, 0);
    const buffer = Buffer.alloc(44 + 32000);
    buffer.write('RIFF');
    buffer.writeUInt32LE(buffer.length - 8, 4);
    buffer.write('WAVE', 8);
    buffer.write('fmt ', 12);
    buffer.writeUInt32LE(16, 16);
    buffer.writeUInt16LE(1, 20);
    buffer.writeUInt16LE(1, 22);
    buffer.writeUInt32LE(16000, 24);
    buffer.writeUInt32LE(32000, 28);
    buffer.writeUInt16LE(2, 32);
    buffer.writeUInt16LE(16, 34);
    buffer.write('data', 36);
    buffer.writeUInt32LE(32000, 40);
    await writeFile(join(folder, 'fixture.wav'), buffer);
    await writeFile(
      join(folder, 'metadata.json'),
      JSON.stringify({
        source: 'Ephemeral test samples, never app content',
        license: 'Test fixture only',
        origin: 'human',
        provider: 'test-file',
        review: { status: 'draft' },
      }),
    );
    const imported = run(
      'import',
      'test-instruction',
      'fixture.wav',
      'metadata.json',
    );
    assert.equal(imported.status, 0, imported.stderr);
    assert.equal(run('check').status, 0);
    const registryPath = join(folder, 'src/core/audio/bundled-audio.ts');
    const registry = await readFile(registryPath, 'utf8');
    await writeFile(
      registryPath,
      await format(registry, { parser: 'typescript', singleQuote: true }),
    );
    const formatted = run('check');
    assert.equal(formatted.status, 0, formatted.stderr);
    const unreviewed = run('validate');
    assert.equal(unreviewed.status, 1);
    assert.match(unreviewed.stderr, /human review required/);
    // Approval is synthetic test metadata, confined to this temporary fixture.
    const manifestPath = join(folder, 'src/content/audio-manifest.json');
    const approvedFixture = audioManifestSchema.parse(
      JSON.parse(await readFile(manifestPath, 'utf8')),
    );
    approvedFixture.assets[0]!.review = {
      status: 'approved',
      reviewer: 'automated-test-fixture-only',
      date: '2026-12-07',
    };
    await writeFile(manifestPath, JSON.stringify(approvedFixture));
    assert.equal(run('validate').status, 0);
    const formattedRegistry = await readFile(registryPath, 'utf8');
    await writeFile(
      registryPath,
      '// "test-instruction" assets/audio/test-instruction.wav\nexport const bundledAudio = {};',
    );
    const commentOnly = run('validate');
    assert.equal(commentOnly.status, 1);
    assert.match(commentOnly.stderr, /incorrect static bundle reference/);
    await writeFile(
      registryPath,
      formattedRegistry.replace(
        'assets/audio/test-instruction.wav',
        'assets/audio/other.wav',
      ),
    );
    const wrongRecording = run('validate');
    assert.equal(wrongRecording.status, 1);
    assert.match(wrongRecording.stderr, /incorrect static bundle reference/);
    await writeFile(registryPath, formattedRegistry);
    assert.match(
      run('import', 'test-instruction', 'fixture.wav', 'metadata.json').stdout,
      /preserved existing/,
    );
    const asset = join(folder, 'assets/audio/test-instruction.wav');
    assert.deepEqual(await readFile(asset), buffer);
    await writeFile(asset, 'corrupt');
    const corrupted = run('check');
    assert.equal(corrupted.status, 1);
    assert.match(corrupted.stderr, /invalid WAV/);
  } finally {
    await rm(folder, { recursive: true });
  }
});
