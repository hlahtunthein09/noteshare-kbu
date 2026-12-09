-- Forward recovery after applied 20261210000200_drop_all.sql.
-- Target: KBU-NoteSharing / pcdazbrywtbcllpntozk. Requires explicit PO approval.
-- Does not rewrite applied history, remove tables, create users or change Auth.
-- Restores the reviewed local foundation and reuses the inspected private bucket.
begin;

do $$
begin
  if not exists (select 1 from supabase_migrations.schema_migrations where version = '20261210000200') then
    raise exception 'Expected applied drop migration is missing; inspect history before recovery.';
  end if;
  if exists (select 1 from pg_class c join pg_namespace n on n.oid = c.relnamespace
    where n.nspname in ('public', 'noteshare_private') and c.relkind in ('r', 'p', 'v', 'm')) then
    raise exception 'Application relations now exist; inspect before recovery.';
  end if;
  if exists (select 1 from auth.users) or exists (select 1 from storage.objects) then
    raise exception 'Auth accounts or stored objects now exist; inspect before recovery.';
  end if;
end;
$$;

create schema if not exists noteshare_private;
revoke all on schema noteshare_private from public, anon, authenticated;
grant usage on schema noteshare_private to authenticated;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete restrict,
  display_name text not null check (char_length(display_name) between 1 and 80
    and display_name = btrim(display_name) and display_name !~ '[[:cntrl:]]'),
  created_at timestamptz not null default now()
);
create table public.student_identities (
  user_id uuid primary key references public.profiles(id) on delete restrict,
  student_id text not null unique check (octet_length(student_id) = 12
    and student_id ~ '^(2[0-9]|30)[0-9]{10}$'),
  created_at timestamptz not null default now()
);
create table noteshare_private.admin_members (
  user_id uuid primary key references public.profiles(id) on delete restrict
);
alter table public.profiles enable row level security;
alter table public.student_identities enable row level security;
alter table noteshare_private.admin_members enable row level security;
revoke all on public.profiles, public.student_identities, noteshare_private.admin_members from public, anon, authenticated;
grant select on public.profiles, public.student_identities to authenticated;
create policy profiles_own_read on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy identities_own_read on public.student_identities for select to authenticated using (user_id = (select auth.uid()));

-- Adapted from inspected Campusloop identity logic, with own-actor helpers only,
-- own-profile privacy, no Campusloop infrastructure/config/secrets or role inputs.
create or replace function noteshare_private.account_can_activate(actor uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from auth.users u where u.id = actor
    and u.is_anonymous is not true and u.email is not null
    and (u.banned_until is null or u.banned_until <= now()));
$$;
create or replace function public.is_eligible_member()
returns boolean language sql stable security definer set search_path = '' as $$
  select auth.uid() is not null
    and noteshare_private.account_can_activate(auth.uid())
    and exists (select 1 from public.profiles p join public.student_identities s
      on s.user_id = p.id where p.id = auth.uid());
$$;
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select public.is_eligible_member() and exists (
    select 1 from noteshare_private.admin_members a where a.user_id = auth.uid());
$$;
create or replace function noteshare_private.reject_identity_update()
returns trigger language plpgsql set search_path = '' as $$
begin
  if new is distinct from old then
    raise exception using errcode = '23514', message = 'Student identity is immutable.';
  end if;
  return new;
end;
$$;
create trigger student_identity_immutable before update on public.student_identities
  for each row execute function noteshare_private.reject_identity_update();

create or replace function public.activate_student_profile(display_name_input text, student_id_input text)
returns void language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := auth.uid();
  existing_id text;
  cleaned_name text := btrim(display_name_input);
begin
  if actor is null or not noteshare_private.account_can_activate(actor) then
    raise exception using errcode = '42501', message = 'Sign in before completing your profile.';
  end if;
  if cleaned_name is null or char_length(cleaned_name) not between 1 and 80
    or cleaned_name ~ '[[:cntrl:]]' or student_id_input is null
    or octet_length(student_id_input) <> 12 or student_id_input !~ '^(2[0-9]|30)[0-9]{10}$' then
    raise exception using errcode = '23514', message = 'Invalid student profile.';
  end if;
  perform 1 from auth.users where id = actor for update;
  select student_id into existing_id from public.student_identities where user_id = actor;
  if found then
    if existing_id = student_id_input then return; end if;
    raise exception using errcode = '23514', message = 'Student identity is immutable.';
  end if;
  insert into public.profiles (id, display_name) values (actor, cleaned_name);
  insert into public.student_identities (user_id, student_id) values (actor, student_id_input);
exception when unique_violation then
  raise exception using errcode = '23505', message = 'Student profile could not be activated.';
end;
$$;

create table public.majors (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null check (char_length(name) between 1 and 120)
);
create table public.subjects (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null check (char_length(name) between 1 and 120)
);
create table public.subject_offerings (
  id uuid primary key default gen_random_uuid(),
  major_id uuid not null references public.majors(id) on delete restrict,
  subject_id uuid not null references public.subjects(id) on delete restrict,
  study_year smallint not null check (study_year between 1 and 4),
  semester smallint not null check (semester in (1, 2)),
  unique (major_id, subject_id, study_year, semester)
);
create index subject_offerings_subject_idx on public.subject_offerings(subject_id);
create table public.documents (
  id uuid primary key default gen_random_uuid(),
  offering_id uuid not null references public.subject_offerings(id) on delete restrict,
  title text not null check (char_length(btrim(title)) between 1 and 200),
  description text check (char_length(description) <= 2000),
  original_filename text not null check (char_length(original_filename) between 1 and 180
    and original_filename !~ '[[:cntrl:]/\\]'),
  file_type text not null check (file_type in ('pdf', 'docx', 'xlsx')),
  size_bytes bigint not null check (size_bytes between 1 and 5242880),
  storage_path text not null unique check (
    storage_path ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}[.](pdf|docx|xlsx)$'
    and right(storage_path, char_length(file_type) + 1) = '.' || file_type),
  published boolean not null default false,
  uploaded_by uuid not null references public.profiles(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index documents_catalog_idx on public.documents(offering_id, published, title, id);
create index documents_uploaded_by_idx on public.documents(uploaded_by);
alter table public.majors enable row level security;
alter table public.subjects enable row level security;
alter table public.subject_offerings enable row level security;
alter table public.documents enable row level security;
revoke all on public.majors, public.subjects, public.subject_offerings, public.documents from public, anon, authenticated;
grant select on public.majors, public.subjects, public.subject_offerings to anon, authenticated;
grant select, insert, update, delete on public.documents to authenticated;
create policy majors_read on public.majors for select to anon, authenticated using (true);
create policy subjects_read on public.subjects for select to anon, authenticated using (true);
create policy offerings_read on public.subject_offerings for select to anon, authenticated using (true);
create policy documents_admin_read on public.documents for select to authenticated using ((select public.is_admin()));
create policy documents_admin_insert on public.documents for insert to authenticated
  with check ((select public.is_admin()) and uploaded_by = (select auth.uid()));
create policy documents_admin_update on public.documents for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy documents_admin_delete on public.documents for delete to authenticated
  using ((select public.is_admin()) and not published);

-- Owner-executed, security-barrier projection: explicit publication predicate;
-- only these safe columns are exposed. Never add private fields or write grants.
create view public.catalog_documents with (security_barrier = true) as
  select d.id, d.offering_id, d.title, d.description, d.file_type, d.size_bytes, d.created_at,
    m.id as major_id, m.name as major_name, o.study_year, o.semester,
    s.id as subject_id, s.code as subject_code, s.name as subject_name
  from public.documents d join public.subject_offerings o on o.id = d.offering_id
    join public.majors m on m.id = o.major_id join public.subjects s on s.id = o.subject_id
  where d.published;
revoke all on public.catalog_documents from public, anon, authenticated;
grant select on public.catalog_documents to anon, authenticated;

-- Keep bucket settings unchanged; abort if the inspected contract has changed.
do $$
begin
  if not exists (select 1 from storage.buckets where id = 'learning-materials'
    and public = false and file_size_limit = 5242880
    and cardinality(allowed_mime_types) = 3
    and allowed_mime_types @> array[
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    ]::text[]) then
    raise exception 'Private bucket settings changed; inspect before recovery.';
  end if;
end;
$$;

-- Only the inspected NoteShare policies are replaced, transactionally.
drop policy if exists materials_read on storage.objects;
drop policy if exists materials_upload on storage.objects;
drop policy if exists materials_remove on storage.objects;

create or replace function noteshare_private.can_read_original(object_name text)
returns boolean language sql stable security definer set search_path = '' as $$
  select public.is_admin() or (public.is_eligible_member() and exists (
    select 1 from public.documents d where d.storage_path = object_name and d.published));
$$;
-- Members resolve a document ID to private object metadata only after a live
-- eligibility check. Storage independently enforces the same read permission.
create or replace function public.get_original_document(document_id_input uuid)
returns table (storage_path text, original_filename text, file_type text, size_bytes bigint)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_eligible_member() then
    raise exception using errcode = '42501', message = 'Complete your profile before accessing originals.';
  end if;
  return query select d.storage_path, d.original_filename, d.file_type, d.size_bytes
    from public.documents d where d.id = document_id_input and (d.published or public.is_admin());
end;
$$;
create policy materials_read on storage.objects for select to authenticated
  using (bucket_id = 'learning-materials' and noteshare_private.can_read_original(name));
create policy materials_upload on storage.objects for insert to authenticated
  with check (bucket_id = 'learning-materials' and (select public.is_admin())
    and name ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}[.](pdf|docx|xlsx)$');
-- No UPDATE policy: originals are never overwritten through the app.
create policy materials_remove on storage.objects for delete to authenticated
  using (bucket_id = 'learning-materials' and (select public.is_admin()) and not exists (
    select 1 from public.documents d where d.storage_path = name and d.published));

create or replace function noteshare_private.guard_document()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  expected_mime text;
begin
  if tg_op = 'UPDATE' and (new.id, new.storage_path, new.file_type, new.size_bytes, new.original_filename, new.uploaded_by, new.created_at)
    is distinct from (old.id, old.storage_path, old.file_type, old.size_bytes, old.original_filename, old.uploaded_by, old.created_at) then
    raise exception using errcode = '23514', message = 'Original is immutable; remove and upload a new document.';
  end if;
  if new.published then
    expected_mime := case new.file_type
      when 'pdf' then 'application/pdf'
      when 'docx' then 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      when 'xlsx' then 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' end;
    if not exists (select 1 from storage.objects o
      where o.bucket_id = 'learning-materials' and o.name = new.storage_path
        and (o.metadata->>'size')::bigint = new.size_bytes
        and o.metadata->>'mimetype' = expected_mime) then
      raise exception using errcode = '23514', message = 'Upload a matching original before publishing.';
    end if;
  end if;
  new.updated_at := now();
  return new;
end;
$$;
create trigger document_guard before insert or update on public.documents
  for each row execute function noteshare_private.guard_document();

revoke all on all functions in schema noteshare_private from public, anon, authenticated;
grant execute on function noteshare_private.can_read_original(text) to authenticated;
revoke all on function public.is_eligible_member(), public.is_admin(), public.activate_student_profile(text, text) from public, anon, authenticated;
grant execute on function public.is_eligible_member(), public.is_admin(), public.activate_student_profile(text, text) to authenticated;
revoke all on function public.get_original_document(uuid) from public, anon, authenticated;
grant execute on function public.get_original_document(uuid) to authenticated;
comment on function public.is_eligible_member() is 'Demo eligibility only: account and atomic profile; not verified email ownership or university enrollment.';
comment on view public.catalog_documents is 'Explicitly published public-safe metadata; no storage keys, uploader identities, original filenames or file URLs.';
commit;
