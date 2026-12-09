-- Account-private bookmarks; no copies, access tokens or original file changes.
create table public.saved_documents (
  user_id uuid not null references auth.users(id) on delete cascade,
  document_id uuid not null references public.documents(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, document_id)
);
create index saved_documents_recent on public.saved_documents(user_id, created_at desc);
alter table public.saved_documents enable row level security;
revoke all on public.saved_documents from public, anon, authenticated;
grant select, delete on public.saved_documents to authenticated;
grant insert (user_id, document_id) on public.saved_documents to authenticated;
create policy saved_documents_own_read on public.saved_documents for select to authenticated
  using (user_id=(select auth.uid()) and (select public.is_eligible_member()));
create policy saved_documents_own_insert on public.saved_documents for insert to authenticated
  with check (user_id=(select auth.uid()) and (select public.is_eligible_member())
    and exists (select 1 from public.catalog_documents d where d.id=document_id));
create policy saved_documents_own_delete on public.saved_documents for delete to authenticated
  using (user_id=(select auth.uid()));
-- No UPDATE grant or policy: save/unsave are explicit insert/delete operations.
