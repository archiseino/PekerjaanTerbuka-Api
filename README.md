# OpenJobs API

OpenJobs API is a TypeScript + Express backend for a job board platform.
It provides authentication, user management, jobs, companies, categories,
applications, bookmarks, documents, and profile endpoints.

## Project Description

This project is designed as a modular REST API with a layered architecture:

- Controllers: HTTP request/response orchestration
- Services: business logic
- Repositories: SQL access via pg
- Validators: request validation with zod
- Middleware: auth, validation, and centralized error handling

The system currently uses varchar IDs across domain tables and generates IDs in
application code using nanoid.

## Tech Stack

- Node.js + TypeScript
- Express 5
- PostgreSQL (pg)
- node-pg-migrate
- Zod
- JSON Web Token (jsonwebtoken)
- bcrypt

## Features

- User CRUD
- Authentication (login, refresh, revoke)
- Company and category management
- Job posting and filtering
- Application flow per user/job
- Bookmark by job and user
- Profile endpoints (summary, applications, bookmarks)
- Health check endpoint

## API Base URL

Local default:

- http://localhost:3000

Health check:

- GET /health

## Environment Variables

Create a .env file in project root.

Required:

```env
PORT=3000

PGHOST=localhost
PGPORT=5432
PGDATABASE=openjobs
PGUSER=postgres
PGPASSWORD=postgres

ACCESS_TOKEN_KEY=your_access_secret
REFRESH_TOKEN_KEY=your_refresh_secret
ACCESS_TOKEN_EXPIRES_IN=1h
```

## Installation

```bash
npm install
```

## Run With Docker Database (Optional)

```bash
docker compose up -d
```

The compose file maps PostgreSQL to localhost:5432.

## Database Migration

Run all migrations:

```bash
npm run migrate up
```

Reset and rebuild schema:

```bash
npm run migrate:reset
```

## Development

Run API in dev mode:

```bash
npm run dev
```

Watch mode:

```bash
npm run dev:watch
```

## Build and Run Production

```bash
npm run build
npm run start
```

## Quality Checks

Type-check:

```bash
npm run typecheck
```

Lint:

```bash
npm run lint
```

## Available Scripts

- npm run dev: run server with tsx
- npm run dev:watch: watch mode with tsx
- npm run build: compile TypeScript and resolve aliases
- npm run start: run built server
- npm run typecheck: run TypeScript checks
- npm run lint: lint source files
- npm run migrate: node-pg-migrate CLI
- npm run migrate:reset: drop/recreate schema then migrate up

## Route Overview

- /users
- /authentication and /authentications
- /companies
- /categories
- /jobs
- /applications
- /bookmarks
- /documents
- /profile

Most mutating endpoints are protected using Bearer token via auth middleware.

## Project Structure

```text
src/
	controller/
	services/
	repository/
	routes/
	validators/
	middleware/
	types/
	utils/
	server/
migrations/
```

## Notes

- JWT payloads are encoded, not encrypted.
- Refresh token records are currently stored by full token value in DB.
- tokenId exists in refresh payload but is not yet used for DB-level session
  tracking/replay detection.

## Author

- Archise1
