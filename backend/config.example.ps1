# Copy the applicable settings into your shell; do not commit populated secrets.
$env:PGHOST = 'localhost'
$env:PGPORT = '5432'
$env:PGDATABASE = 'postgres'
$env:PGUSER = 'postgres'
# Set PGPASSFILE to the path of your protected PostgreSQL password file, or
# supply PGPASSWORD securely in your environment. Do not put a password here.
# Set PGSSLMODE according to your database provider's TLS requirements.
