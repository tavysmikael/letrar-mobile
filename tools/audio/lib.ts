import { createHash } from 'node:crypto';
import type { Instruction } from '../../src/content/schema.ts';

export function sha256(value: string | Uint8Array): string {
  return createHash('sha256').update(value).digest('hex');
}
export function instructionHash(instruction: Instruction): string {
  return sha256(
    JSON.stringify({
      locale: 'pt-BR',
      role: instruction.role,
      text: instruction.text,
    }),
  );
}
export function inspectWav(bytes: Uint8Array): { durationSeconds: number } {
  const buffer = Buffer.from(bytes);
  if (
    buffer.length < 44 ||
    buffer.toString('ascii', 0, 4) !== 'RIFF' ||
    buffer.toString('ascii', 8, 12) !== 'WAVE'
  )
    throw new Error('Expected a PCM WAV recording');
  if (buffer.readUInt32LE(4) + 8 !== buffer.length)
    throw new Error('Truncated or malformed WAV');
  let formatFound = false;
  let dataBytes = 0;
  let byteRate = 0;
  for (let offset = 12; offset + 8 <= buffer.length;) {
    const name = buffer.toString('ascii', offset, offset + 4);
    const size = buffer.readUInt32LE(offset + 4);
    const start = offset + 8;
    if (start + size > buffer.length) throw new Error('Invalid WAV chunk');
    if (name === 'fmt ') {
      if (size < 16) throw new Error('Invalid WAV format');
      const channels = buffer.readUInt16LE(start + 2);
      const sampleRate = buffer.readUInt32LE(start + 4);
      byteRate = buffer.readUInt32LE(start + 8);
      if (
        buffer.readUInt16LE(start) !== 1 ||
        channels !== 1 ||
        buffer.readUInt16LE(start + 14) !== 16 ||
        buffer.readUInt16LE(start + 12) !== 2 ||
        byteRate !== sampleRate * 2 ||
        ![16000, 22050, 24000, 44100, 48000].includes(sampleRate)
      )
        throw new Error('Use mono 16-bit PCM WAV at 16–48 kHz');
      formatFound = true;
    }
    if (name === 'data') dataBytes += size;
    offset = start + size + (size % 2);
  }
  if (!formatFound || dataBytes === 0 || dataBytes % 2 !== 0 || byteRate === 0)
    throw new Error('WAV has no valid audio samples');
  const durationSeconds = dataBytes / byteRate;
  if (durationSeconds > 60)
    throw new Error('Instruction recordings must be at most 60 seconds');
  return { durationSeconds };
}

export interface AudioProvider {
  generate(instruction: Instruction): Promise<Uint8Array>;
}
