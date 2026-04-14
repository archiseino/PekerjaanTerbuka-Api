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
		CREATE TABLE "authentication" (
			"id" varchar PRIMARY KEY NOT NULL,
			"token" text UNIQUE NOT NULL,
			"created_at" timestamptz NOT NULL DEFAULT (now()),
			"updated_at" timestamptz NOT NULL DEFAULT (now())
		);

		COMMENT ON TABLE "authentication" IS 'Invalidated JWT tokens for logout and refresh token rotation.';
	`);
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.sql(`
		DROP TABLE IF EXISTS "authentication" CASCADE;
	`);
};
