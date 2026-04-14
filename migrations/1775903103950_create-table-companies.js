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
		CREATE TABLE "companies" (
			"id" varchar PRIMARY KEY NOT NULL,
			"name" varchar NOT NULL,
			"location" varchar,
			"description" text,
			"created_at" timestamptz NOT NULL DEFAULT (now()),
			"updated_at" timestamptz NOT NULL DEFAULT (now())
		);

		COMMENT ON TABLE "companies" IS 'A company is owned by a user. One user can own one company.';

	`);
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.sql(`
		DROP TABLE IF EXISTS "companies" CASCADE;
	`);
};
