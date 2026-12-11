BEGIN;
ALTER TABLE public.user_table ADD COLUMN IF NOT EXISTS user_type text;
ALTER TABLE public.user_table ADD COLUMN IF NOT EXISTS remarks text;
ALTER TABLE public.user_table ADD COLUMN IF NOT EXISTS password_hash text;
CREATE UNIQUE INDEX IF NOT EXISTS user_table_account_email_unique ON public.user_table (lower(btrim(email))) WHERE password_hash IS NOT NULL;
CREATE TABLE IF NOT EXISTS public.student_courses (
  user_id bigint NOT NULL REFERENCES public.user_table(id),
  course text NOT NULL CHECK (course IN ('MEAN stack', 'MERN stack', 'Full stack', 'Angular')),
  PRIMARY KEY (user_id, course)
);
COMMIT;
