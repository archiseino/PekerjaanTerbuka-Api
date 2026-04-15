/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 */
export const up = (pgm) => {
  pgm.sql(`
    ALTER TABLE "documents"
      ADD COLUMN IF NOT EXISTS "filename" varchar NOT NULL DEFAULT '',
      ADD COLUMN IF NOT EXISTS "original_name" varchar NOT NULL DEFAULT '',
      ADD COLUMN IF NOT EXISTS "size" bigint NOT NULL DEFAULT 0,
      ADD COLUMN IF NOT EXISTS "mime_type" varchar NOT NULL DEFAULT '';
  `);
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 */
export const down = (pgm) => {
  pgm.sql(`
    ALTER TABLE "documents"
      DROP COLUMN IF EXISTS "filename",
      DROP COLUMN IF EXISTS "original_name",
      DROP COLUMN IF EXISTS "size",
      DROP COLUMN IF EXISTS "mime_type";
  `);
};
