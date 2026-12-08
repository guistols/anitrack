import { SQLiteDatabase } from "expo-sqlite";

const DATABASE_VERSION = 2;

export async function initializeDatabase(db: SQLiteDatabase) {
  const row = await db.getFirstAsync<{ user_version: number }>(
    "PRAGMA user_version"
  );
  let version = row?.user_version ?? 0;

  if (version >= DATABASE_VERSION) return;

  await db.execAsync("PRAGMA journal_mode = WAL;");

  await db.withTransactionAsync(async () => {
    if (version === 0) {
      await db.execAsync(`
        CREATE TABLE IF NOT EXISTS my_list (
          id INTEGER PRIMARY KEY NOT NULL,
          title TEXT NOT NULL,
          image TEXT,
          score REAL,
          episodes INTEGER,
          status TEXT,
          genres TEXT,
          added_at INTEGER NOT NULL
        );
      `);
      version = 1;
    }

    if (version === 1) {
      await db.execAsync(`
        ALTER TABLE my_list ADD COLUMN watch_status TEXT NOT NULL DEFAULT 'plan';
        ALTER TABLE my_list ADD COLUMN user_score INTEGER;
        ALTER TABLE my_list ADD COLUMN watched_episodes INTEGER NOT NULL DEFAULT 0;
        ALTER TABLE my_list ADD COLUMN notes TEXT;
      `);
      version = 2;
    }

    await db.execAsync(`PRAGMA user_version = ${DATABASE_VERSION}`);
  });
}