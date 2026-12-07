import { readFile } from 'node:fs/promises';
import {
  contentSchema,
  audioManifestSchema,
} from '../../src/content/schema.ts';

const required = [
  'onboarding-welcome',
  'onboarding-practice',
  'onboarding-profile',
  'onboarding-ready',
  'settings-help',
  'error-retry',
];
try {
  const content = contentSchema.parse(
    JSON.parse(await readFile('src/content/onboarding.json', 'utf8')),
  );
  const manifest = audioManifestSchema.parse(
    JSON.parse(await readFile('src/content/audio-manifest.json', 'utf8')),
  );
  for (const id of required)
    if (!content.instructions.some((instruction) => instruction.id === id))
      throw new Error(`Missing UI instruction: ${id}`);
  for (const asset of manifest.assets)
    if (
      !content.instructions.some((instruction) => instruction.id === asset.id)
    )
      throw new Error(`Unknown audio reference: ${asset.id}`);
  const missing = content.instructions.filter(
    (instruction) =>
      !manifest.assets.some((asset) => asset.id === instruction.id),
  );
  console.log(
    `Content schema valid: ${content.instructions.length} instructions. ${missing.length} missing audio resources (release blocker).`,
  );
} catch (error) {
  console.error(
    error instanceof Error ? error.message : 'Content validation failed',
  );
  process.exitCode = 1;
}
