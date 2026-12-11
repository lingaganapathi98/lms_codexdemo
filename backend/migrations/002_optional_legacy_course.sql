-- Preserve existing course values; new registrations choose courses after sign-in.
ALTER TABLE public.user_table ALTER COLUMN course DROP NOT NULL;
