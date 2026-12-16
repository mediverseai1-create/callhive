-- Table privileges. Needed on projects that do not grant new tables to the API roles automatically.
-- Row Level Security (schema.sql) still limits which rows each user can see.
grant usage on schema public to anon, authenticated, service_role;
grant all on all tables in schema public to service_role;
grant select, insert, update, delete on public.leads, public.calls, public.sequences, public.signals to authenticated;
grant select on public.profiles, public.payments to authenticated;
grant update (full_name, company) on public.profiles to authenticated;
