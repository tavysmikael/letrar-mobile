import { spawnSync } from 'node:child_process';

const profile = process.env.EAS_BUILD_PROFILE;
if (profile === 'production' || profile === 'preview') {
  for (const script of [
    'tools/content/validate.ts',
    'tools/audio/pipeline.ts',
  ]) {
    const result = spawnSync(
      process.execPath,
      [script, ...(script.includes('pipeline') ? ['validate'] : [])],
      { stdio: 'inherit' },
    );
    if (result.error || result.status !== 0) {
      console.error(
        'Distribution blocked: content and approved bundled recordings are required.',
      );
      process.exit(1);
    }
  }
} else {
  console.log(
    'Development build: missing/draft audio is allowed and must remain visibly identified.',
  );
}
