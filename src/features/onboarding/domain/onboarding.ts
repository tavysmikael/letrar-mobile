export const stages = ['welcome', 'practice', 'profile', 'ready'] as const;
export type OnboardingStage = (typeof stages)[number];
export const profileIcons = ['sun', 'leaf', 'house'] as const;
export type ProfileIcon = (typeof profileIcons)[number];

export interface LocalProfile {
  id: string;
  icon: ProfileIcon;
  stage: OnboardingStage;
  autoplay: boolean;
}

export function nextStage(stage: OnboardingStage): OnboardingStage {
  return stages[Math.min(stages.indexOf(stage) + 1, stages.length - 1)]!;
}

export interface ProfileRepository {
  loadOrCreate(): Promise<LocalProfile>;
  save(profile: LocalProfile): Promise<void>;
}
