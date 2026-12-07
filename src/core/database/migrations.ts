import type { Database } from './connection.ts';

export const migrations = [
  {
    version: 1,
    sql: `
      CREATE TABLE profiles (
        id TEXT PRIMARY KEY NOT NULL,
        icon TEXT NOT NULL CHECK (icon IN ('sun', 'leaf', 'house'))
      );
      CREATE TABLE user_preferences (
        profile_id TEXT PRIMARY KEY NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
        onboarding_stage TEXT NOT NULL CHECK (onboarding_stage IN ('welcome', 'practice', 'profile', 'ready')),
        autoplay INTEGER NOT NULL DEFAULT 0 CHECK (autoplay IN (0, 1))
      );
      CREATE TABLE schema_migrations (
        version INTEGER PRIMARY KEY NOT NULL,
        applied_at TEXT NOT NULL
      );
    `,
  },
] as const;

export async function migrate(database: Database): Promise<void> {
  await database.execAsync(
    'PRAGMA foreign_keys = ON; PRAGMA journal_mode = WAL;',
  );
  await database.withExclusiveTransactionAsync(async (transaction) => {
    const current = await transaction.getFirstAsync<{ user_version: number }>(
      'PRAGMA user_version',
    );
    const version = current?.user_version ?? 0;
    const latest = migrations.at(-1)!.version;
    if (version > latest) {
      throw new Error('This database requires a newer version of Letrar.');
    }
    for (const migration of migrations) {
      if (migration.version <= version) continue;
      await transaction.execAsync(migration.sql);
      await transaction.runAsync(
        'INSERT INTO schema_migrations(version, applied_at) VALUES (?, ?)',
        migration.version,
        new Date().toISOString(),
      );
      await transaction.execAsync(`PRAGMA user_version = ${migration.version}`);
    }
  });
}
