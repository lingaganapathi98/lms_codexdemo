# Registration API

Run `npm ci` in this directory, then `npm run check:db` to verify the connection with `SELECT 1`, and `npm start` to start the API. The local defaults are `localhost:5432`, database `postgres`, user `postgres`; `PGHOST`, `PGPORT`, `PGDATABASE`, and `PGUSER` override them. See `config.example.ps1` for an example. Supply the password through a protected PostgreSQL password file (`PGPASSFILE` can specify its path) or `PGPASSWORD`. Set `PGSSLMODE` to `verify-full` for TLS with certificate and hostname verification when supported by the provider, and configure the trusted CA as required. The default API port is 3001; `PORT` overrides it. Never commit credentials. The API expects `public.user_table` to exist and does not create or modify the schema. `LLM.sql` also inserts sample data; execute it only after reviewing it and obtaining approval for database changes.

The API connects directly using the `pg` driver; the PostgreSQL MCP server is a separate development inspection tool and is not needed at runtime. `check:db` verifies connectivity, not table permissions or the configured schema. Registration requires INSERT access, while the dashboard requires SELECT access.

Run `npm run migrate:accounts` against the intended database to apply the account and student profile-course migrations in `migrations/`. The second migration makes the legacy course column optional without removing existing values. Registrations no longer select courses; authenticated students add them to their profiles. Existing registrations without password hashes cannot sign in and their emails cannot be reused for new accounts. No separate sign-in table is used. Existing duplicate emails are preserved; password-backed accounts have a separate case-insensitive unique index. The application needs SELECT and INSERT rights on `student_courses` and access to the added user columns.

Sessions and sign-in rate limits are held in one server process and reset on restart; they are not suitable for multiple instances. Use HTTPS and `NODE_ENV=production` for secure cookies. Before public deployment, add email verification, account recovery, shared session storage and distributed rate limiting, and define a trusted process for faculty/admin privileges. Selecting a role during registration grants no faculty or admin capabilities. Profile course selections are not enrollments.

The frontend development server proxies `/api` to port 3001. In production, configure the web server to proxy `/api` to this service and serve the SPA entry point for `/registration`, `/dashboard`, `/sign-in`, and `/student/courses`. Preserve the original Host header for origin checking. The dashboard's course counts reflect only legacy registrations that included a course; its location counts include all registrations. Neither represents confirmed admissions. Run `npm test` for API tests; those tests use a mock database, not PostgreSQL.

For the configured local database, set connection details in PowerShell before starting the API (the password file supplies the password):

```powershell
$env:PGHOST = 'localhost'
$env:PGPORT = '5432'
$env:PGDATABASE = 'postgres'
$env:PGUSER = 'postgres'
npm start
```
