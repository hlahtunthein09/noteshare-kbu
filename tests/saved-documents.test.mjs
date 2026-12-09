import test from 'node:test';
import assert from 'node:assert/strict';
import {parseSaveInput,setSavedWithClient} from '../lib/saved/manage.ts';
const id='92000000-0000-4000-8000-000000000001';
test('save input accepts only a document ID and explicit boolean state',()=>{
  assert.deepEqual(parseSaveInput({documentId:id,saved:true}),{documentId:id,saved:true});
  for(const input of [null,[],{}, {documentId:'bad',saved:true},{documentId:id,saved:'true'},{documentId:id,saved:true,userId:'victim'}])assert.throws(()=>parseSaveInput(input));
});
function client({eligible=true,user=true,code=null}={}){const calls=[];return {calls,auth:{getUser:async()=>({data:{user:user?{id:'verified-actor'}:null},error:null})},rpc:async()=>({data:eligible,error:null}),from:table=>({insert:async row=>{calls.push({table,row});return {error:code?{code}:null};},delete:()=>({eq:(column,value)=>{calls.push({column,value});return {eq:async(column,value)=>{calls.push({column,value});return {error:null};}};}})})};}
test('save derives ownership from verified Auth and never accepts a selected actor',async()=>{const c=client();await setSavedWithClient(c,{documentId:id,saved:true});assert.deepEqual(c.calls,[{table:'saved_documents',row:{user_id:'verified-actor',document_id:id}}]);});
test('guest/incomplete actors cannot mutate saves',async()=>{for(const c of [client({user:false}),client({eligible:false})]){await assert.rejects(setSavedWithClient(c,{documentId:id,saved:true}));assert.equal(c.calls.length,0);}});
test('duplicate save is idempotent, unrelated storage failure is surfaced',async()=>{await setSavedWithClient(client({code:'23505'}),{documentId:id,saved:true});await assert.rejects(setSavedWithClient(client({code:'42501'}),{documentId:id,saved:true}));});
test('unsave always scopes deletion to verified actor and exact document',async()=>{const c=client();await setSavedWithClient(c,{documentId:id,saved:false});assert.deepEqual(c.calls,[{column:'user_id',value:'verified-actor'},{column:'document_id',value:id}]);});
