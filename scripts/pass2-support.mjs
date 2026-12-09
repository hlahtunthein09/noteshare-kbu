/** Shared harness for the bounded Pass 2 demo scripts. No service-role client. */
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';
export const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
process.chdir(root);process.loadEnvFile('.env.local');process.loadEnvFile('.env.demo.local');
export const target='pcdazbrywtbcllpntozk';
assert.equal(process.env.NEXT_PUBLIC_SUPABASE_URL,`https://${target}.supabase.co`);
export const prior=JSON.parse(await fs.readFile('.env.pass1-fixtures.local','utf8'));assert.equal(prior.target,target);
registerHooks({resolve(specifier,context,next){try{return next(specifier,context);}catch(error){if(error.code==='ERR_MODULE_NOT_FOUND'&&specifier.startsWith('.')&&!path.extname(specifier))return next(`${specifier}.ts`,context);throw error;}}});
export const {publishWithClient}=await import('../lib/admin/publish.ts');
export const {editWithClient,removeWithClient}=await import('../lib/admin/manage.ts');
export const {catalogSearchExpression,matchesCatalogKeyword}=await import('../lib/catalog/search.ts');
export const makeClient=()=>createClient(process.env.NEXT_PUBLIC_SUPABASE_URL,process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>fetch(input,{...init,cache:'no-store'})}});
export async function actor(role){const client=makeClient();const login=await client.auth.signInWithPassword({email:process.env[`NOTESHARE_${role.toUpperCase()}_EMAIL`],password:process.env[`NOTESHARE_${role.toUpperCase()}_PASSWORD`]});assert.ok(!login.error,'Existing fixture sign-in failed (credentials suppressed)');assert.equal(login.data.user.id,prior.userIds[role]);return {client,id:login.data.user.id};}
export function authorized(){assert.ok(process.argv.includes('--authorized'),'Explicit authorization of the prepared Pass 2 remote scope is required.');}
