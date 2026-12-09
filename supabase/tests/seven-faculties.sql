-- Rehearse the bounded curriculum transaction; no retained changes.
-- Dedicated NoteShare demo curriculum only. Requires bounded PO authorization.
-- Rename the existing demo major, insert six; preserve offerings/files/accounts.
begin;
lock table public.majors in share row exclusive mode;
create temporary table expected_faculties (id uuid primary key, code text unique, name text) on commit drop;
insert into expected_faculties values
('10000000-0000-4000-8000-000000000001','DEMO-DTI','Bachelor of Science in Digital Technology Innovation (B.Sc.)'),
('10000000-0000-4000-8000-000000000002','DEMO-THAI','Bachelor of Arts in Thai Language for Foreigners'),
('10000000-0000-4000-8000-000000000003','DEMO-HRM','BA in Hotel and Restaurant Management'),
('10000000-0000-4000-8000-000000000004','DEMO-CE','Civil Engineering (B.Eng.)'),
('10000000-0000-4000-8000-000000000005','DEMO-LC','Language for Communication (BA) (International Program)'),
('10000000-0000-4000-8000-000000000006','DEMO-AIM','Aviation Industry Management (BBA) (International Program)'),
('10000000-0000-4000-8000-000000000007','DEMO-ME','BBA in Management and Entrepreneurship');
do $$ begin
  if not exists (select 1 from public.majors where id='10000000-0000-4000-8000-000000000001') then
    raise exception 'Expected existing demo major is missing';
  end if;
  if exists (
    select 1 from public.majors m left join expected_faculties e on e.id=m.id
    where e.id is null or not (
      (m.code=e.code and m.name=e.name) or
      (m.id='10000000-0000-4000-8000-000000000001' and m.code='DEMO-CS' and m.name='Computer Science (fictional demo)')
    )
  ) then raise exception 'Unexpected curriculum; no changes applied'; end if;
end $$;
update public.majors m set code=e.code, name=e.name from expected_faculties e
where m.id=e.id and m.id='10000000-0000-4000-8000-000000000001'
  and m.code='DEMO-CS' and m.name='Computer Science (fictional demo)';
insert into public.majors (id,code,name)
select e.id,e.code,e.name from expected_faculties e
where not exists (select 1 from public.majors m where m.id=e.id);
do $$ begin
  if (select count(*) from public.majors)<>7 or exists (
    select 1 from expected_faculties e left join public.majors m using(id)
    where m.id is null or m.code<>e.code or m.name<>e.name
  ) then raise exception 'Seven-faculty postcondition failed'; end if;
end $$;
select count(*) as rehearsed_faculties from public.majors;
rollback;
