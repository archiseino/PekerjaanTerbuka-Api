/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
  pgm.sql(`
		CREATE TABLE "bookmarks" (
			"id" varchar PRIMARY KEY NOT NULL,
			"user_id" varchar NOT NULL,
			"job_id" varchar NOT NULL,
			"created_at" timestamptz NOT NULL DEFAULT (now()),
			"updated_at" timestamptz NOT NULL DEFAULT (now())
		);

		COMMENT ON TABLE "bookmarks" IS 'A user can only bookmark a job once.';

		CREATE UNIQUE INDEX "uq_bookmarks_user_job" ON "bookmarks" ("user_id", "job_id");

		ALTER TABLE "bookmarks"
			ADD FOREIGN KEY ("user_id") REFERENCES "users" ("id") DEFERRABLE INITIALLY IMMEDIATE;

		ALTER TABLE "bookmarks"
			ADD FOREIGN KEY ("job_id") REFERENCES "jobs" ("id") DEFERRABLE INITIALLY IMMEDIATE;
	`);
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.sql(`
		DROP TABLE IF EXISTS "bookmarks" CASCADE;
	`);
};
