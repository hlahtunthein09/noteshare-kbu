-- MANUAL ONLY, after preflight and foundation migration on the dedicated demo.
-- Transactional SQL policy checks, NOT actual Auth-session or Storage HTTP tests.
-- Uses fictional .invalid identities; every test-created row is rolled back.
begin;
create function pg_temp.check_true(ok boolean, label text) returns void
language plpgsql as $$ begin
  if ok is distinct from true then raise exception 'FAIL: %', label; end if;
end; $$;
create function pg_temp.expect_error(statement text, expected_state text) returns void
language plpgsql as $$ begin
  begin
    execute statement;
  exception when others then
    if sqlstate = expected_state then return; end if;
    raise;
  end;
  raise exception 'Expected SQLSTATE % for negative check', expected_state;
end; $$;

insert into auth.users (id, aud, role, email, is_anonymous) values
  ('91000000-0000-4000-8000-000000000001', 'authenticated', 'authenticated', 'member-a@noteshare.invalid', false),
  ('91000000-0000-4000-8000-000000000002', 'authenticated', 'authenticated', 'member-b@noteshare.invalid', false),
  ('91000000-0000-4000-8000-000000000003', 'authenticated', 'authenticated', 'incomplete@noteshare.invalid', false);

set local role anon;
select pg_temp.check_true((select count(*) from public.catalog_documents) >= 0, 'guest can read safe metadata');
select pg_temp.expect_error('select * from public.documents', '42501');
select pg_temp.expect_error('select * from public.student_identities', '42501');
select pg_temp.expect_error('select public.is_eligible_member()', '42501');
reset role;

select set_config('request.jwt.claim.sub', '91000000-0000-4000-8000-000000000001', true);
set local role authenticated;
select pg_temp.check_true(not public.is_eligible_member(), 'new account is incomplete');
select pg_temp.expect_error($q$select public.activate_student_profile('Demo', '310000000001')$q$, '23514');
select pg_temp.check_true((select count(*) from public.profiles) = 0, 'invalid activation leaves no partial profile');
select public.activate_student_profile('Demo member A', '209100000001');
select public.activate_student_profile('Demo member A', '209100000001');
select pg_temp.check_true(public.is_eligible_member() and not public.is_admin(), 'member eligible without curator authority');
select pg_temp.expect_error($q$select public.activate_student_profile('Demo', '209100000002')$q$, '23514');
select pg_temp.expect_error($q$update public.student_identities set student_id = '209100000002'$q$, '42501');
select pg_temp.expect_error($q$insert into noteshare_private.admin_members values ('91000000-0000-4000-8000-000000000001')$q$, '42501');
select pg_temp.check_true((select count(*) from public.documents) = 0, 'member cannot enumerate private document rows');
reset role;

select set_config('request.jwt.claim.sub', '91000000-0000-4000-8000-000000000002', true);
set local role authenticated;
select pg_temp.expect_error($q$select public.activate_student_profile('Demo B', '209100000001')$q$, '23505');
select pg_temp.check_true(not public.is_eligible_member(), 'duplicate identity loser stays incomplete');
select pg_temp.check_true((select count(*) from public.profiles) = 0, 'duplicate activation rolled back both rows');
select public.activate_student_profile('Demo member B', '209100000002');
select pg_temp.check_true((select count(*) from public.student_identities) = 1, 'only own identity readable');
select pg_temp.check_true((select student_id from public.student_identities) = '209100000002', 'other member ID private');
reset role;

-- Explicit operator provisioning inside this disposable transaction only.
insert into noteshare_private.admin_members values ('91000000-0000-4000-8000-000000000001');
select set_config('request.jwt.claim.sub', '91000000-0000-4000-8000-000000000001', true);
set local role authenticated;
select pg_temp.check_true(public.is_admin(), 'operator-provisioned eligible curator recognized');
select pg_temp.check_true((select count(*) from public.student_identities) = 1, 'curator still only reads own identity');
reset role;

select set_config('request.jwt.claim.sub', '91000000-0000-4000-8000-000000000003', true);
set local role authenticated;
select pg_temp.check_true(not public.is_eligible_member() and not public.is_admin(), 'incomplete account stays ineligible');
select pg_temp.expect_error($q$select * from public.get_original_document('92000000-0000-4000-8000-000000000001')$q$, '42501');
reset role;

select pg_temp.check_true((select public = false and file_size_limit = 5242880 from storage.buckets where id = 'learning-materials'), 'bucket private with 5 MiB limit');
select 'SQL contract checks passed; real Auth/Storage API and concurrent checks remain required.' as result;
rollback;
