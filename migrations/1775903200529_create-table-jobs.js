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
  // Wrap under the primary uuid, but it seems the expected id should be VARCHAR
  // Because the false scenario takes the id as varchar, not uuid
  pgm.sql(`
		CREATE TABLE "jobs" (
			"id" varchar PRIMARY KEY NOT NULL,
			"company_id" varchar NOT NULL,
			"category_id" varchar NOT NULL,
			"title" varchar NOT NULL,
			"description" text NOT NULL,
			"job_type" job_type NOT NULL DEFAULT 'full-time',
			"experience_level" experience_level NOT NULL DEFAULT 'mid',
			"location_type" location_type NOT NULL DEFAULT 'onsite',
			"location_city" varchar,
			"salary_min" integer,
			"salary_max" integer,
			"is_salary_visible" boolean NOT NULL DEFAULT true,
			"status" job_status NOT NULL DEFAULT 'open',
			"created_at" timestamptz NOT NULL DEFAULT (now()),
			"updated_at" timestamptz NOT NULL DEFAULT (now())
		);

		COMMENT ON TABLE "jobs" IS 'Job listings posted by companies.';

		ALTER TABLE "jobs"
			ADD FOREIGN KEY ("company_id") REFERENCES "companies" ("id") DEFERRABLE INITIALLY IMMEDIATE;

		ALTER TABLE "jobs"
			ADD FOREIGN KEY ("category_id") REFERENCES "categories" ("id") DEFERRABLE INITIALLY IMMEDIATE;
	`);
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.sql(`
		DROP TABLE IF EXISTS "jobs" CASCADE;
	`);
};
