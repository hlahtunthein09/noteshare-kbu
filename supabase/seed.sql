-- Fictional demo curriculum only. Local preparation; remote execution needs PO approval.
-- No Auth accounts, roles, documents or phantom storage records are inserted.
begin;
insert into public.majors (id, code, name) values
  ('10000000-0000-4000-8000-000000000001', 'DEMO-CS', 'Computer Science (fictional demo)');
insert into public.subjects (id, code, name) values
  ('20000000-0000-4000-8000-000000000001', 'DEMO-CS101', 'Programming Fundamentals (demo)'),
  ('20000000-0000-4000-8000-000000000002', 'DEMO-CS201', 'Data Organization (demo)');
insert into public.subject_offerings (id, major_id, subject_id, study_year, semester) values
  ('30000000-0000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000001', '20000000-0000-4000-8000-000000000001', 1, 1),
  ('30000000-0000-4000-8000-000000000002', '10000000-0000-4000-8000-000000000001', '20000000-0000-4000-8000-000000000002', 2, 2);
commit;
