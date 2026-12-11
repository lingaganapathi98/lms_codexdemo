-- PostgreSQL schema and example data. Execute only against the intended database.
CREATE TABLE IF NOT EXISTS user_table (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  username VARCHAR(255) NOT NULL UNIQUE,
  email VARCHAR(255) NOT NULL,
  course VARCHAR(255) NOT NULL,
  location VARCHAR(255) NOT NULL
);

-- Sample records; safe to rerun for these usernames.
INSERT INTO user_table (username, email, course, location) VALUES
  ('Avery Morgan', 'avery@example.com', 'MEAN stack', 'London'),
  ('Sam Rivera', 'sam@example.com', 'MERN stack', 'Chennai'),
  ('Jordan Lee', 'jordan@example.com', 'Full stack', 'Toronto')
ON CONFLICT (username) DO NOTHING;
