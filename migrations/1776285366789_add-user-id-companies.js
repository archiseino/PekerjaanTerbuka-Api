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
        ALTER TABLE "companies"
        ADD COLUMN IF NOT EXISTS "user_id" varchar;

        -- Backfilling with id of the random "admin" user in the users table. 
        -- This is a temporary measure and should be removed once all companies have a valid user_id.
        UPDATE companies
        SET user_id = 'flnYR0bAI2wzgw8r4o6no'
        WHERE user_id IS NULL;

        -- Alter FK
        ALTER TABLE "companies"
        ADD CONSTRAINT companies_user_id_fkey
        FOREIGN KEY (user_id) REFERENCES users(id) DEFERRABLE INITIALLY IMMEDIATE;

        -- Alter table to set user_id as NOT NULL after backfilling
        ALTER TABLE "companies"
        ALTER COLUMN "user_id" SET NOT NULL;
    `);
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.sql(`
        ALTER TABLE "companies"
        ALTER COLUMN "user_id" DROP NOT NULL;

        ALTER TABLE "companies"
        DROP CONSTRAINT IF EXISTS companies_user_id_fkey;

        ALTER TABLE "companies"
        DROP COLUMN IF EXISTS "user_id";
    `);
};
