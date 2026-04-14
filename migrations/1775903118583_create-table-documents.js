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
		CREATE TABLE "documents" (
			"id" varchar PRIMARY KEY NOT NULL,
			"user_id" varchar NOT NULL,
			"name" varchar NOT NULL,
			"url" varchar NOT NULL,
			"type" document_type NOT NULL DEFAULT 'resume',
			"created_at" timestamptz NOT NULL DEFAULT (now()),
			"updated_at" timestamptz NOT NULL DEFAULT (now())
		);

		COMMENT ON TABLE "documents" IS 'Uploaded documents such as resumes and cover letters.';

		ALTER TABLE "documents"
			ADD FOREIGN KEY ("user_id") REFERENCES "users" ("id") DEFERRABLE INITIALLY IMMEDIATE;
	`);
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.sql(`
		DROP TABLE IF EXISTS "documents" CASCADE;
	`);
};
