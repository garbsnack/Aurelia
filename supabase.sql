-- Amelyne: stops impossible times. Run once in the Supabase SQL editor.
alter table public.runs add constraint runs_sane check (
  char_length(name) between 1 and 16
  and time_ms between 235000 and 86400000
  and eggs between 0 and 10
) not valid;
revoke update, delete, truncate on table public.runs from anon, authenticated;
