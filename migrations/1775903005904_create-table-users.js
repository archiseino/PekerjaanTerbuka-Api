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
		DROP TABLE IF EXISTS "users" CASCADE;

		CREATE TYPE "user_role" AS ENUM (
			'user',
			'admin'
		);

		CREATE TYPE "job_type" AS ENUM (
			'full-time',
			'part-time',
			'contract',
			'internship',
			'remote'
		);

		CREATE TYPE "experience_level" AS ENUM (
			'junior',
			'mid',
			'senior',
			'lead',
			'executive'
		);

		CREATE TYPE "location_type" AS ENUM (
			'remote',
			'onsite',
			'hybrid'
		);

		CREATE TYPE "job_status" AS ENUM (
			'open',
			'closed',
			'draft'
		);

		CREATE TYPE "application_status" AS ENUM (
			'pending',
			'reviewed',
			'accepted',
			'rejected'
		);

		CREATE TYPE "document_type" AS ENUM (
			'resume',
			'cover_letter',
			'portfolio',
			'other'
		);

		CREATE TABLE "users" (
			"id" varchar PRIMARY KEY NOT NULL,
			"name" varchar NOT NULL,
			"email" varchar UNIQUE NOT NULL,
			"password" varchar NOT NULL,
			"role" user_role NOT NULL DEFAULT 'user',
			"created_at" timestamp DEFAULT (now()),
			"updated_at" timestamp DEFAULT (now())
		);

		COMMENT ON TABLE "users" IS 'Stores all registered users. role can be user or admin.';
	`);
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.sql(`
		DROP TABLE IF EXISTS "users";

		DROP TYPE IF EXISTS "document_type" CASCADE;
		DROP TYPE IF EXISTS "application_status" CASCADE;
		DROP TYPE IF EXISTS "job_status" CASCADE;
		DROP TYPE IF EXISTS "location_type" CASCADE;
		DROP TYPE IF EXISTS "experience_level" CASCADE;
		DROP TYPE IF EXISTS "job_type" CASCADE;
		DROP TYPE IF EXISTS "user_role" CASCADE;

		DROP EXTENSION IF EXISTS "pgcrypto";
	`);
};
