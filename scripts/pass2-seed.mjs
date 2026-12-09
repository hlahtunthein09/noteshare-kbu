/** Publish exactly the 21 reviewed team-authored PDFs, once, as the existing curator.
 * --dry-run validates local files/manifest only and performs no network calls.
 * --authorized performs the separately approved bounded content expansion.
 */
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {root,target,actor,publishWithClient,authorized} from './pass2-support.mjs';
import path from 'node:path';
const manifest=JSON.parse(await fs.readFile('fixtures/pass2-manifest.json','utf8'));
assert.equal(manifest.length,21);assert.equal(new Set(manifest.map(item=>item.filename)).size,21);
for(const item of manifest){assert.match(item.filename,/^[a-z-]+\.pdf$/);assert.equal(item.license,'CC0-1.0');assert.ok(['30000000-0000-4000-8000-000000000001','30000000-0000-4000-8000-000000000002'].includes(item.offeringId));const bytes=await fs.readFile(path.join(root,'fixtures/pass2-originals',item.filename));assert.equal(bytes.length,item.sizeBytes);assert.equal(createHash('sha256').update(bytes).digest('hex'),item.sha256);}
if(process.argv.includes('--dry-run')){console.log(JSON.stringify({target,newOriginals:21,subjects:2,totalWithExisting:24,localHashes:'PASS',remoteWrites:0}));process.exit(0);}
authorized();
const curator=await actor('curator');assert.equal((await curator.client.rpc('is_admin')).data,true);
const stateFile='.env.pass2-fixtures.local';let state={target,documentIds:{}};try{state=JSON.parse(await fs.readFile(stateFile,'utf8'));assert.equal(state.target,target);}catch(error){if(error.code!=='ENOENT')throw error;}
for(const item of manifest){
 let id=state.documentIds[item.filename];
 const existing=await curator.client.from('documents').select('id,storage_path,published').eq('title',item.title).eq('offering_id',item.offeringId).eq('uploaded_by',curator.id).limit(2);
 assert.ifError(existing.error);assert.ok(existing.data.length<=1,'Ambiguous existing sample; inspect before resuming.');
 if(id||existing.data.length){const row=existing.data.find(row=>!id||row.id===id);assert.ok(row&&row.published,'A retained sample changed or was removed; inspect before resuming.');const original=await curator.client.storage.from('learning-materials').download(row.storage_path,{cacheNonce:crypto.randomUUID()});assert.ifError(original.error);assert.equal(createHash('sha256').update(Buffer.from(await original.data.arrayBuffer())).digest('hex'),item.sha256);id=row.id;}
 else{const bytes=await fs.readFile(path.join(root,'fixtures/pass2-originals',item.filename));id=await publishWithClient(curator.client,{title:item.title,description:item.description,offeringId:item.offeringId},new File([bytes],item.filename,{type:item.mimeType}));}
 state.documentIds[item.filename]=id;await fs.writeFile(stateFile,JSON.stringify(state,null,2)+'\n',{mode:0o600});console.log(`PASS published original ${item.filename}`);
}
console.log(JSON.stringify({target,retainedPass2Originals:Object.keys(state.documentIds).length,expectedTotal:24}));
