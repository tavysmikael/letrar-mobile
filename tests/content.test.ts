import { contentSchema, audioManifestSchema } from '../src/content/schema';
import content from '../src/content/onboarding.json';
import { inspectWav, instructionHash } from '../tools/audio/lib';

test('onboarding content has stable IDs and objectives', () => {
  expect(contentSchema.safeParse(content).success).toBe(true);
});
test('duplicate instructions and empty objectives fail validation', () => {
  expect(
    contentSchema.safeParse({
      ...content,
      instructions: [content.instructions[0], content.instructions[0]],
    }).success,
  ).toBe(false);
  expect(
    contentSchema.safeParse({
      ...content,
      instructions: [{ ...content.instructions[0], objective: '' }],
    }).success,
  ).toBe(false);
});
test('audio metadata cannot traverse outside the asset directory', () => {
  expect(
    audioManifestSchema.safeParse({
      version: 1,
      assets: [{ id: 'test-audio', file: '../secret.wav' }],
    }).success,
  ).toBe(false);
});
test('a changed instruction invalidates the recording hash', () => {
  const instruction = contentSchema.parse(content).instructions[0]!;
  expect(instructionHash(instruction)).not.toBe(
    instructionHash({ ...instruction, text: 'Outra orientação' }),
  );
});
test('corrupt and empty recordings are rejected instead of treated as audio', () => {
  expect(() => inspectWav(Buffer.alloc(0))).toThrow('PCM WAV');
  expect(() => inspectWav(Buffer.from('not a recording'))).toThrow('PCM WAV');
});
test('valid PCM metadata is derived from samples rather than trusted blindly', () => {
  const buffer = Buffer.alloc(44 + 32000);
  buffer.write('RIFF', 0);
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
  expect(inspectWav(buffer).durationSeconds).toBe(1);
  buffer.writeUInt32LE(64000, 28);
  expect(() => inspectWav(buffer)).toThrow('mono 16-bit');
});
