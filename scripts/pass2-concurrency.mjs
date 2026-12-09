/** Real concurrent activation of the two existing incomplete fixtures, then
 * operator cleanup of ONLY their temporary profiles/identities. No Auth users.
 * --prepare writes the exact ignored cleanup SQL locally without remote calls.
 */
import fs from 'node:fs/promises';import assert from 'node:assert/strict';import {execFileSync} from 'node:child_process';
import {target,prior,actor,authorized} from './pass2-support.mjs';
const roles=['incomplete','other'];const ids=roles.map(role=>prior.userIds[role]);for(const id of ids)assert.match(id,/^[a-f0-9-]{36}$/i);
const studentId=process.env.NOTESHARE_OTHER_STUDENT_ID;assert.match(studentId,/^(2[0-9]|30)[0-9]{10}$/);assert.match(prior.run,/^[a-f0-9]{8}$/);
const idList=ids.map(id=>`'${id}'::uuid`).join(',');const cleanupFile='.env.pass2-cleanup.local';
const sql=`-- Bounded cleanup: only the two pre-existing fictional Pass 1 incomplete fixtures.\nbegin;\ndo $cleanup$\nbegin\n  if (select count(*) from auth.users where id in (${idList}) and email in ('noteshare.pass1.${prior.run}.incomplete@example.com','noteshare.pass1.${prior.run}.other@example.com')) <> 2 then raise exception 'Fixture mismatch; stop'; end if;\n  if exists (select 1 from noteshare_private.admin_members where user_id in (${idList})) or exists (select 1 from public.documents where uploaded_by in (${idList})) then raise exception 'Fixture has unrelated role/content; stop'; end if;\n  if exists (select 1 from public.profiles where id in (${idList}) and display_name not in ('Pass 2 race A','Pass 2 race B')) or exists (select 1 from public.student_identities where user_id in (${idList}) and student_id <> '${studentId}') then raise exception 'Unexpected profile or identity; stop'; end if;\n  delete from public.student_identities where user_id in (${idList}) and student_id = '${studentId}';\n  delete from public.profiles where id in (${idList}) and display_name in ('Pass 2 race A','Pass 2 race B');\nend;\n$cleanup$;\ncommit;\n`;
await fs.writeFile(cleanupFile,sql,{mode:0o600});
if(process.argv.includes('--prepare')){console.log(JSON.stringify({target,existingFixtureAccounts:2,newAuthAccounts:0,temporaryRaceProfiles:'at most one',cleanupFile,remoteWrites:0}));process.exit(0);}
authorized();assert.equal((await fs.readFile('supabase/.temp/project-ref','utf8')).trim(),target);
const actors=await Promise.all(roles.map(actor));for(const user of actors){assert.equal((await user.client.rpc('is_eligible_member')).data,false);const p=await user.client.from('profiles').select('id');assert.ifError(p.error);assert.equal(p.data.length,0);}
let failure;
try{
 const results=await Promise.all(actors.map((user,index)=>user.client.rpc('activate_student_profile',{display_name_input:index?'Pass 2 race B':'Pass 2 race A',student_id_input:studentId})));
 assert.equal(results.filter(result=>!result.error).length,1);assert.equal(results.filter(result=>result.error?.code==='23505').length,1);
 for(let i=0;i<actors.length;i++){const profile=await actors[i].client.from('profiles').select('id');assert.ifError(profile.error);assert.equal(profile.data.length,results[i].error?0:1);}
 console.log('PASS concurrent real activation: one winner, one unique-constraint loser, no partial losing profile');
}catch(error){failure=error;}finally{
 try{execFileSync('supabase.exe',['db','query','--remote','--file',cleanupFile,'--yes'],{stdio:'pipe'});console.log('PASS bounded operator cleanup restored both incomplete fixtures');}
 catch{throw new Error('CLI cleanup failed. Run manually: supabase db query --remote --file .env.pass2-cleanup.local --yes');}
}
for(const user of actors)assert.equal((await user.client.rpc('is_eligible_member')).data,false);
if(failure)throw new Error('Concurrent activation check failed; fixtures were restored (details suppressed).');
