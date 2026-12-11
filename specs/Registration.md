# Registration page

- The `/registration` route presents a form with required Name, Email, and Location fields. It does not offer course selection; students add courses after signing in.
- Name accepts letters, spaces, apostrophes and hyphens, with no digits. Email must have a valid email format. Location is at most 200 characters. The server repeats validation and rejects course selection in registration requests.
- Submit sends the form to `POST /api/registrations`; the API inserts the name as `username` and the other fields into PostgreSQL `user_table`. Show success, duplicate-name, validation, and service-error feedback; retain values after an error.
- The page is responsive, has associated labels and visible errors, and provides a link back to the homepage.
- Required User Type is one of student, faculty, or admin. Remarks is optional free text, up to 2,000 characters. Password is required and has 12–128 characters. The server validates these fields and stores only a salted password hash. Faculty and admin selections confer no privileged functionality.
- Existing registrations without passwords remain intact and cannot sign in until an account activation process is established.
