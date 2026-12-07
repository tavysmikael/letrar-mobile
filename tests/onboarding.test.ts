import { advanceOnboarding } from '../src/features/onboarding/application/save-progress';
import {
  nextStage,
  type LocalProfile,
  type ProfileRepository,
} from '../src/features/onboarding/domain/onboarding';

const profile: LocalProfile = {
  id: 'local-profile',
  icon: 'sun',
  stage: 'welcome',
  autoplay: false,
};
test.each([
  ['welcome', 'practice'],
  ['practice', 'profile'],
  ['profile', 'ready'],
  ['ready', 'ready'],
] as const)('advances %s to %s', (stage, expected) => {
  expect(nextStage(stage)).toBe(expected);
});
test('waits for persistence before returning the next stage', async () => {
  let complete: () => void = () => {
    throw new Error('Not initialized');
  };
  const save = jest.fn(
    () =>
      new Promise<void>((resolve) => {
        complete = resolve;
      }),
  );
  const repository: ProfileRepository = { save, loadOrCreate: jest.fn() };
  let resolved = false;
  const result = advanceOnboarding(repository, profile, 'leaf').then(
    (value) => {
      resolved = true;
      return value;
    },
  );
  expect(resolved).toBe(false);
  expect(profile.stage).toBe('welcome');
  complete();
  expect(await result).toEqual({ ...profile, stage: 'practice', icon: 'leaf' });
});
test('propagates a failed write without mutating the current profile', async () => {
  const repository: ProfileRepository = {
    save: jest.fn().mockRejectedValue(new Error('Disk full')),
    loadOrCreate: jest.fn(),
  };
  await expect(advanceOnboarding(repository, profile)).rejects.toThrow(
    'Disk full',
  );
  expect(profile.stage).toBe('welcome');
});
