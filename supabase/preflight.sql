-- One read-only statement: the CLI may display only the last statement's result.
-- No identity values, credentials, file bytes or object names are returned.
select jsonb_pretty(jsonb_build_object(
  'database', current_database(),
  'postgres_version', current_setting('server_version'),
  'relations', (select coalesce(jsonb_agg(to_jsonb(r) order by r.schema_name, r.relation_name), '[]'::jsonb) from (
    select n.nspname as schema_name, c.relname as relation_name, c.relkind, c.relrowsecurity
    from pg_class c join pg_namespace n on n.oid = c.relnamespace
    where n.nspname in ('public', 'noteshare_private', 'supabase_migrations')
      and c.relkind in ('r', 'v', 'p', 'm')
  ) r),
  'functions', (select coalesce(jsonb_agg(to_jsonb(f) order by f.schema_name, f.function_name), '[]'::jsonb) from (
    select n.nspname as schema_name, p.proname as function_name,
      pg_get_function_identity_arguments(p.oid) as arguments,
      p.prosecdef as security_definer, p.proconfig as settings
    from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'noteshare_private' or (n.nspname = 'public' and p.proname in (
      'is_eligible_member', 'is_admin', 'activate_student_profile', 'get_original_document'))
  ) f),
  'policies', (select coalesce(jsonb_agg(to_jsonb(p) order by p.schemaname, p.tablename, p.policyname), '[]'::jsonb) from (
    select schemaname, tablename, policyname, roles, cmd, qual, with_check
    from pg_policies where schemaname in ('public', 'storage', 'noteshare_private')
  ) p),
  'buckets', (select coalesce(jsonb_agg(to_jsonb(b) order by b.id), '[]'::jsonb) from (
    select id, public, file_size_limit, allowed_mime_types from storage.buckets
  ) b),
  'auth_account_count', (select count(*) from auth.users),
  'storage_object_count', (select count(*) from storage.objects),
  'estimated_rows', (select coalesce(jsonb_agg(to_jsonb(t) order by t.schemaname, t.relname), '[]'::jsonb) from (
    select schemaname, relname, n_live_tup as estimated_rows from pg_stat_user_tables
    where schemaname in ('public', 'noteshare_private', 'storage')
  ) t)
)) as noteshare_inventory;
