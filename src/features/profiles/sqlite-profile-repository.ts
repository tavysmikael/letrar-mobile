import { z } from 'zod';
import type { Database } from '../../core/database/connection.ts';
import {
  profileIcons,
  stages,
  type LocalProfile,
  type ProfileRepository,
} from '../onboarding/domain/onboarding.ts';

const profileSchema = z.object({
  id: z.string().min(1),
  icon: z.enum(profileIcons),
  stage: z.enum(stages),
  autoplay: z.boolean(),
});
const rowSchema = profileSchema
  .omit({ autoplay: true })
  .extend({ autoplay: z.union([z.literal(0), z.literal(1)]) });
const defaultProfile: LocalProfile = {
  id: 'local-profile',
  icon: 'sun',
  stage: 'welcome',
  autoplay: true,
};

export class SqliteProfileRepository implements ProfileRepository {
  private database: Database;
  constructor(database: Database) {
    this.database = database;
  }

  async loadOrCreate(): Promise<LocalProfile> {
    await this.database.withExclusiveTransactionAsync(async (transaction) => {
      await transaction.runAsync(
        'INSERT OR IGNORE INTO profiles(id, icon) VALUES (?, ?)',
        defaultProfile.id,
        defaultProfile.icon,
      );
      await transaction.runAsync(
        'INSERT OR IGNORE INTO user_preferences(profile_id, onboarding_stage, autoplay) VALUES (?, ?, ?)',
        defaultProfile.id,
        defaultProfile.stage,
        Number(defaultProfile.autoplay),
      );
    });
    const row = rowSchema.parse(
      await this.database.getFirstAsync<unknown>(
        `SELECT p.id, p.icon, u.onboarding_stage AS stage, u.autoplay
       FROM profiles p JOIN user_preferences u ON u.profile_id = p.id WHERE p.id = ?`,
        defaultProfile.id,
      ),
    );
    return { ...row, autoplay: row.autoplay === 1 };
  }

  async save(profile: LocalProfile): Promise<void> {
    const validated = profileSchema.parse(profile);
    if (validated.id !== defaultProfile.id)
      throw new Error('Unknown local profile');
    await this.database.withExclusiveTransactionAsync(async (transaction) => {
      const existing = await transaction.getFirstAsync<{ id: string }>(
        'SELECT id FROM profiles WHERE id = ?',
        validated.id,
      );
      if (!existing) throw new Error('Local profile no longer exists');
      await transaction.runAsync(
        'UPDATE profiles SET icon = ? WHERE id = ?',
        validated.icon,
        validated.id,
      );
      await transaction.runAsync(
        'UPDATE user_preferences SET onboarding_stage = ?, autoplay = ? WHERE profile_id = ?',
        validated.stage,
        validated.autoplay ? 1 : 0,
        validated.id,
      );
    });
  }
}
