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
		CREATE TABLE "applications" (
			"id" varchar PRIMARY KEY NOT NULL,
			"user_id" varchar NOT NULL,
			"job_id" varchar NOT NULL,
			"status" application_status NOT NULL DEFAULT 'pending',
			"created_at" timestamptz NOT NULL DEFAULT (now()),
			"updated_at" timestamptz NOT NULL DEFAULT (now())
		);

		COMMENT ON TABLE "applications" IS 'A user can only apply once per job.';

		CREATE UNIQUE INDEX "uq_applications_user_job" ON "applications" ("user_id", "job_id");

		ALTER TABLE "applications"
			ADD FOREIGN KEY ("user_id") REFERENCES "users" ("id") DEFERRABLE INITIALLY IMMEDIATE;

		ALTER TABLE "applications"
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
		DROP TABLE IF EXISTS "applications" CASCADE;
	`);
};
