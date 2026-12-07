import {
  nextStage,
  type LocalProfile,
  type ProfileIcon,
  type ProfileRepository,
} from '../domain/onboarding.ts';

export async function advanceOnboarding(
  repository: ProfileRepository,
  profile: LocalProfile,
  icon?: ProfileIcon,
): Promise<LocalProfile> {
  const updated = {
    ...profile,
    icon: icon ?? profile.icon,
    stage: nextStage(profile.stage),
  };
  await repository.save(updated);
  return updated;
}
