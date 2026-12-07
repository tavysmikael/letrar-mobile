import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type {
  Connection,
  Database,
  SqlValue,
} from '../src/core/database/connection.ts';
import { migrate } from '../src/core/database/migrations.ts';
import { SqliteProfileRepository } from '../src/features/profiles/sqlite-profile-repository.ts';

function adapter(sqlite: DatabaseSync): Database {
  const connection: Connection = {
    async execAsync(sql) {
      sqlite.exec(sql);
    },
    async runAsync(sql, ...parameters: SqlValue[]) {
      return sqlite.prepare(sql).run(...parameters);
    },
    async getFirstAsync<T>(sql: string, ...parameters: SqlValue[]) {
      return (sqlite.prepare(sql).get(...parameters) as T | undefined) ?? null;
    },
  };
  return {
    ...connection,
    async withExclusiveTransactionAsync(task) {
      sqlite.exec('BEGIN IMMEDIATE');
      try {
        await task(connection);
        sqlite.exec('COMMIT');
      } catch (error) {
        sqlite.exec('ROLLBACK');
        throw error;
      }
    },
  };
}
test('profile, stage and preferences survive a real SQLite close/reopen', async () => {
  const folder = await mkdtemp(join(tmpdir(), 'letrar-database-'));
  const file = join(folder, 'profile.db');
  let sqlite = new DatabaseSync(file);
  try {
    let database = adapter(sqlite);
    await migrate(database);
    let repository = new SqliteProfileRepository(database);
    const profile = await repository.loadOrCreate();
    assert.equal(profile.stage, 'welcome');
    assert.equal(profile.autoplay, true);
    await repository.save({
      ...profile,
      icon: 'leaf',
      stage: 'ready',
      autoplay: false,
    });
    sqlite.close();
    sqlite = new DatabaseSync(file);
    database = adapter(sqlite);
    await migrate(database);
    repository = new SqliteProfileRepository(database);
    assert.deepEqual(await repository.loadOrCreate(), {
      ...profile,
      icon: 'leaf',
      stage: 'ready',
      autoplay: false,
    });
    assert.equal(
      sqlite.prepare('SELECT COUNT(*) AS count FROM schema_migrations').get()
        ?.count,
      1,
    );
  } finally {
    sqlite.close();
    await rm(folder, { recursive: true });
  }
});
test('schema migrates from version zero, enforces foreign keys and rejects a future schema', async () => {
  const sqlite = new DatabaseSync(':memory:');
  try {
    await migrate(adapter(sqlite));
    assert.equal(sqlite.prepare('PRAGMA user_version').get()?.user_version, 1);
    assert.throws(
      () =>
        sqlite
          .prepare(
            "INSERT INTO user_preferences VALUES ('absent', 'welcome', 0)",
          )
          .run(),
      /FOREIGN KEY/,
    );
    sqlite.exec('PRAGMA user_version = 2');
    await assert.rejects(migrate(adapter(sqlite)), /newer version/);
    assert.equal(sqlite.prepare('PRAGMA user_version').get()?.user_version, 2);
  } finally {
    sqlite.close();
  }
});
test('a failed migration rolls back DDL and version together', async () => {
  const sqlite = new DatabaseSync(':memory:');
  const base = adapter(sqlite);
  const failing: Database = {
    ...base,
    withExclusiveTransactionAsync: (task) =>
      base.withExclusiveTransactionAsync((transaction) =>
        task({
          ...transaction,
          async execAsync(sql) {
            await transaction.execAsync(sql);
            if (sql.includes('CREATE TABLE profiles'))
              throw new Error('Simulated interruption');
          },
        }),
      ),
  };
  try {
    await assert.rejects(migrate(failing), /interruption/);
    assert.equal(sqlite.prepare('PRAGMA user_version').get()?.user_version, 0);
    assert.equal(
      sqlite
        .prepare("SELECT name FROM sqlite_master WHERE name = 'profiles'")
        .get(),
      undefined,
    );
    await migrate(base);
    assert.equal(sqlite.prepare('PRAGMA user_version').get()?.user_version, 1);
  } finally {
    sqlite.close();
  }
});
test('a failed preference update rolls back the icon change', async () => {
  const sqlite = new DatabaseSync(':memory:');
  try {
    const database = adapter(sqlite);
    await migrate(database);
    const repository = new SqliteProfileRepository(database);
    const profile = await repository.loadOrCreate();
    sqlite.exec(
      "CREATE TRIGGER reject_preferences BEFORE UPDATE ON user_preferences BEGIN SELECT RAISE(ABORT, 'disk write unavailable'); END",
    );
    await assert.rejects(
      repository.save({ ...profile, icon: 'house', stage: 'ready' }),
      /disk write/,
    );
    assert.deepEqual(await repository.loadOrCreate(), profile);
  } finally {
    sqlite.close();
  }
});
test('invalid persisted stage is reported instead of resetting the learner data', async () => {
  const sqlite = new DatabaseSync(':memory:');
  try {
    const database = adapter(sqlite);
    await migrate(database);
    const repository = new SqliteProfileRepository(database);
    await repository.loadOrCreate();
    sqlite.exec(
      "PRAGMA ignore_check_constraints = ON; UPDATE user_preferences SET onboarding_stage = 'invalid'",
    );
    await assert.rejects(repository.loadOrCreate());
    assert.equal(
      sqlite.prepare('SELECT onboarding_stage FROM user_preferences').get()
        ?.onboarding_stage,
      'invalid',
    );
  } finally {
    sqlite.close();
  }
});
