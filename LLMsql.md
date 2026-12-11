# PostgreSQL setup

`LLM.sql` contains the DDL for `user_table` and three sample records. It assigns an identity primary key and requires a unique username. The sample inserts ignore existing usernames on reruns; `CREATE TABLE IF NOT EXISTS` does not migrate an existing table.

The schema and three sample records have been applied to the local `postgres` database on port 5432. The registration API insert was verified in a transaction that was rolled back.

After obtaining the connection details and approval to modify the target database, run from the repository root:

```powershell
psql -h <host> -p <port> -U <username> -d <database> -v ON_ERROR_STOP=1 -f LLM.sql
```

Use PostgreSQL's password prompt or a secure local credential mechanism. Set `PGSSLMODE` as required by the database provider. This command executes both the schema and sample inserts; review the target and file before running it. To inspect the result, use `psql` and run `\d user_table` and `SELECT id, username, email, course, location FROM user_table;`.
