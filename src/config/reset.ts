// scripts/reset-db.js
import pg from 'pg';
import 'dotenv/config';

const client = new pg.Client({
  user: process.env['PGUSER'],
  host: process.env['PGHOST'],
  database: process.env['PGDATABASE'],
  password: process.env['PGPASSWORD'],
  port: Number(process.env['PGPORT']) || 5432,
});

await client.connect();

await client.query(`
  -- Drop all your tables
  DROP TABLE IF EXISTS "pgmigrations" CASCADE;
  DROP TABLE IF EXISTS "users" CASCADE;
  DROP TABLE IF EXISTS "jobs" CASCADE;
  DROP TABLE IF EXISTS "applications" CASCADE;
  DROP TABLE IF EXISTS "documents" CASCADE;
  DROP TABLE IF EXISTS "bookmarks" CASCADE;
  DROP TABLE IF EXISTS "categories" CASCADE;
  DROP TABLE IF EXISTS "companies" CASCADE;
  DROP TABLE IF EXISTS "authentication" CASCADE;


  -- Drop all enums
  DROP TYPE IF EXISTS "document_type" CASCADE;
  DROP TYPE IF EXISTS "application_status" CASCADE;
  DROP TYPE IF EXISTS "job_status" CASCADE;
  DROP TYPE IF EXISTS "location_type" CASCADE;
  DROP TYPE IF EXISTS "experience_level" CASCADE;
  DROP TYPE IF EXISTS "job_type" CASCADE;
  DROP TYPE IF EXISTS "user_role" CASCADE;

  -- Drop extension
  DROP EXTENSION IF EXISTS "pgcrypto";
`);

await client.end();
console.log('DB wiped clean ✓');
