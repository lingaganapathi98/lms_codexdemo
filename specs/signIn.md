# Sign-in page

- `/sign-in` presents the Login Screen with required email, password, and user type (student, faculty, or admin), plus a Submit button and a link to `/registration`.
- The API verifies a password-backed account and returns a generic error for incorrect credentials. Passwords are salted and hashed, never stored in plaintext.
- Students go to `/student/courses`, where they can view the listed courses and add them to their profile. The server authorizes both listing and changes. This list is not an enrollment or purchase.
- Faculty and admin see “In progress” after authentication. Self-selected user types do not grant administrative privileges.
