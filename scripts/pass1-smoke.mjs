/** Bounded live verification. Never run without explicit PO fixture authorization.
 * Target fixed to the dedicated demo; credentials persist only in ignored
 * .env.demo.local for PO manual checks. No service-role client or emails.
 * Leaves four fictional users and three permitted originals for manual review.
 */
import fs from "node:fs/promises";
import path from "node:path";
import assert from "node:assert/strict";
import { randomBytes, createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
process.chdir(root);
process.loadEnvFile(".env.local");
if (!process.argv.includes("--authorized")) throw new Error("Explicit PO authorization is required before --authorized.");
const target = "pcdazbrywtbcllpntozk";
assert.equal(process.env.NEXT_PUBLIC_SUPABASE_URL, `https://${target}.supabase.co`);
const base = process.env.NOTESHARE_SMOKE_ORIGIN || "http://127.0.0.1:3100";
assert.match(base, /^http:\/\/(127\.0\.0\.1|localhost):\d+$/);
registerHooks({ resolve(specifier, context, next) {
  try { return next(specifier, context); }
  catch (error) { if (error.code === "ERR_MODULE_NOT_FOUND" && specifier.startsWith(".") && !path.extname(specifier)) return next(`${specifier}.ts`, context); throw error; }
} });
const { publishWithClient } = await import("../lib/admin/publish.ts");
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const client = () => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }) } });
const artifactsFile = path.join(root, ".env.demo.local");
const stateFile = path.join(root, ".env.pass1-fixtures.local");
let prior = null;
try {
  await fs.access(artifactsFile);
  if (!process.argv.includes("--resume")) throw new Error("Demo fixtures already exist; inspect before another run.");
  process.loadEnvFile(".env.demo.local");
  prior = JSON.parse(await fs.readFile(stateFile, "utf8"));
  assert.equal(prior.target, target);
} catch (error) { if (error.code !== "ENOENT") throw error; }
const settings = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/settings`, { headers: { apikey: key } });
assert.equal((await settings.json()).mailer_autoconfirm, true, "Disable Confirm email manually before live signup; no email will be sent by this script.");
const run = prior?.run ?? randomBytes(4).toString("hex");
const seed = String(Date.now()).slice(-9);
const accounts = Object.fromEntries(["member", "curator", "incomplete", "other"].map((role, index) => [role, {
  email: prior ? process.env[`NOTESHARE_${role.toUpperCase()}_EMAIL`] : `noteshare.pass1.${run}.${role}@example.com`,
  password: prior ? process.env[`NOTESHARE_${role.toUpperCase()}_PASSWORD`] : randomBytes(24).toString("base64url"),
  studentId: (prior && process.env[`NOTESHARE_${role.toUpperCase()}_STUDENT_ID`]) || `20${seed}${index}`,
  client: client(), jar: new Map(), id: prior?.userIds?.[role] ?? null,
}]));
const documents = prior?.documentIds ?? [];
const failures = [];
async function saveState() {
  const lines = ["# Fictional NoteShare Pass 1 demo credentials. PRIVATE: ignored by Git."];
  for (const [role, user] of Object.entries(accounts)) lines.push(`NOTESHARE_${role.toUpperCase()}_EMAIL=${user.email}`, `NOTESHARE_${role.toUpperCase()}_PASSWORD=${user.password}`, `NOTESHARE_${role.toUpperCase()}_STUDENT_ID=${user.studentId}`);
  await fs.writeFile(artifactsFile, lines.join("\n") + "\n", { mode: 0o600 });
  await fs.writeFile(stateFile, JSON.stringify({ target, run, userIds: Object.fromEntries(Object.entries(accounts).map(([role, user]) => [role, user.id])), documentIds: documents }, null, 2), { mode: 0o600 });
}
function absorb(jar, response) {
  for (const cookie of response.headers.getSetCookie()) {
    const part = cookie.split(";", 1)[0]; const split = part.indexOf("=");
    const name = part.slice(0, split), value = part.slice(split + 1);
    if (value) jar.set(name, value); else jar.delete(name);
  }
}
async function request(route, jar = new Map(), options = {}) {
  const response = await fetch(`${base}${route}`, { ...options, redirect: "manual", headers: { ...options.headers, Cookie: [...jar].map(([name, value]) => `${name}=${value}`).join("; ") } });
  absorb(jar, response); return response;
}
async function submit(route, jar, values) {
  const page = await request(route, jar); assert.equal(page.status, 200);
  const html = await page.text();
  const action = html.match(/name="(\$ACTION_ID_[^"]+)"/);
  assert.ok(action, "Server-action form must render a progressive-enhancement action ID.");
  const form = new FormData(); form.set(action[1], "");
  for (const [name, value] of Object.entries(values)) form.set(name, value);
  return request(route, jar, { method: "POST", body: form, headers: { Origin: base } });
}
async function check(label, work) {
  try { await work(); console.log(`PASS ${label}`); }
  catch (error) { failures.push(label); console.error(`FAIL ${label}: ${error instanceof assert.AssertionError ? error.message : "Request or application operation failed (credentials suppressed)."}`); }
}
function sqlCommand(sql) {
  // Fixed executable + argument array. SQL contains only generated UUIDs.
  return execFileSync(process.platform === "win32" ? "supabase.exe" : "supabase", ["db", "query", "--remote", "--yes", sql], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
}
async function authenticate(user) {
  const login = await user.client.auth.signInWithPassword({ email: user.email, password: user.password });
  assert.ifError(login.error); user.id = login.data.user.id;
}
try {
  await saveState();
  await check("guest catalog and file denial", async () => {
    const catalog = await request("/library"); assert.equal(catalog.status, 200); assert.match(await catalog.text(), /Shared documents/);
    const original = await request("/api/documents/92000000-0000-4000-8000-000000000001/original");
    assert.equal(original.status, 401); assert.match(original.headers.get("cache-control"), /no-store/);
  });
  for (const role of ["member", "curator"]) {
    const user = accounts[role];
    await check(`${role} real app ${user.id ? "login" : "registration"} and persisted SSR session`, async () => {
      const result = user.id
        ? await submit("/auth/login", user.jar, { email: user.email, password: user.password, next: "/library" })
        : await submit("/auth/sign-up", user.jar, { email: user.email, password: user.password, confirmPassword: user.password, displayName: `Fictional ${role}`, studentId: user.studentId, next: "/library" });
      assert.ok([303, 307].includes(result.status)); assert.ok(result.headers.get("location")?.endsWith("/library"), `Unexpected app redirect: ${result.headers.get("location")}`);
      await authenticate(user);
      assert.equal((await user.client.rpc("is_eligible_member")).data, true);
      const account = await request("/account", user.jar); assert.equal(account.status, 200); assert.match(await account.text(), /Registered member|Team curator/);
      await saveState();
    });
  }
  for (const role of ["incomplete", "other"]) {
    const user = accounts[role];
    if (!user.id) { const signup = await user.client.auth.signUp({ email: user.email, password: user.password }); assert.ifError(signup.error); }
    await authenticate(user); await saveState();
  }
  if (!accounts.curator.id || !accounts.member.id) throw new Error("Registration setup failed; inspect saved fixture state before retrying.");
  await check("invalid app profile input rejected before signup", async () => {
    const user = accounts.member;
    const rejected = await submit("/auth/sign-up", new Map(), { email: user.email, password: user.password, confirmPassword: user.password, displayName: "Fictional member", studentId: "319200000001", next: "/library" });
    assert.ok([303, 307].includes(rejected.status));
    assert.match(rejected.headers.get("location"), /error=.*12/);
  });
  await check("incomplete account login routes to profile and bytes stay denied", async () => {
    const user = accounts.incomplete;
    const login = await submit("/auth/login", user.jar, { email: user.email, password: user.password, next: "/library" });
    assert.ok([303, 307].includes(login.status)); assert.match(login.headers.get("location"), /complete-profile/);
    assert.equal((await request("/api/documents/92000000-0000-4000-8000-000000000001/original", user.jar)).status, 403);
  });
  await check("member direct document insert denied by database", async () => {
    const denied = await accounts.member.client.from("documents").insert({ offering_id: "30000000-0000-4000-8000-000000000001", title: "Denied direct insert", original_filename: "not-uploaded.pdf", file_type: "pdf", size_bytes: 10, storage_path: "92000000-0000-4000-8000-000000000001.pdf", published: false, uploaded_by: accounts.member.id });
    assert.equal(denied.error?.code, "42501");
  });
  if (process.argv.includes("--member-only")) { await saveState(); console.log(JSON.stringify({ mode: "member-only", target, run, fixtureUsers: 4, failedChecks: failures })); process.exit(failures.length ? 1 : 0); }
  assert.match(accounts.curator.id, /^[0-9a-f-]{36}$/);
  if ((await accounts.curator.client.rpc("is_admin")).data !== true) sqlCommand(`insert into noteshare_private.admin_members(user_id) values ('${accounts.curator.id}') on conflict (user_id) do nothing;`);
  await check("trusted curator and member role separation", async () => {
    assert.equal((await accounts.curator.client.rpc("is_admin")).data, true);
    assert.equal((await accounts.member.client.rpc("is_admin")).data, false);
    const spoof = await accounts.member.client.rpc("is_admin", { user_id: accounts.member.id }); assert.ok(spoof.error);
    const roleWrite = await accounts.member.client.schema("noteshare_private").from("admin_members").insert({ user_id: accounts.member.id }); assert.ok(roleWrite.error);
  });
  await check("duplicate Student ID rolls back the losing profile", async () => {
    const duplicate = await accounts.other.client.rpc("activate_student_profile", { display_name_input: "Fictional other", student_id_input: accounts.member.studentId });
    assert.equal(duplicate.error?.code, "23505");
    assert.equal((await accounts.other.client.rpc("is_eligible_member")).data, false);
  });
  await check("private IDs and direct profile immutability", async () => {
    const ids = await accounts.member.client.from("student_identities").select("user_id,student_id");
    assert.ifError(ids.error); assert.equal(ids.data.length, 1); assert.equal(ids.data[0].user_id, accounts.member.id);
    const mutation = await accounts.member.client.from("student_identities").update({ student_id: accounts.other.studentId }).eq("user_id", accounts.member.id); assert.ok(mutation.error);
  });
  const manifest = JSON.parse(await fs.readFile(path.join(root, "fixtures/manifest.json"), "utf8"));
  for (const fixture of manifest) {
    await check(`curator uploads and publishes actual ${fixture.filename}`, async () => {
      const bytes = await fs.readFile(path.join(root, "fixtures/originals", fixture.filename));
      let id = documents[manifest.indexOf(fixture)];
      if (!id) { id = await publishWithClient(accounts.curator.client, { offeringId: fixture.offeringId, title: fixture.title, description: "Team-created fictional sample. CC0 1.0." }, new File([bytes], fixture.filename, { type: fixture.mimeType })); documents.push(id); await saveState(); }
      const metadata = await accounts.curator.client.from("documents").select("storage_path").eq("id", id).single(); assert.ifError(metadata.error);
      const keyPath = metadata.data.storage_path;
      for (const user of [accounts.incomplete, accounts.other]) assert.ok((await user.client.storage.from("learning-materials").download(keyPath)).error);
      const anon = client(); assert.ok((await anon.storage.from("learning-materials").download(keyPath)).error);
      assert.ok((await accounts.member.client.storage.from("learning-materials").upload(keyPath + ".pdf", bytes, { contentType: "application/pdf" })).error);
      const retrieved = await accounts.member.client.storage.from("learning-materials").download(keyPath); assert.ifError(retrieved.error);
      assert.equal(createHash("sha256").update(Buffer.from(await retrieved.data.arrayBuffer())).digest("hex"), fixture.sha256);
      const response = await request(`/api/documents/${id}/original`, accounts.member.jar); assert.equal(response.status, 200);
      assert.match(response.headers.get("content-disposition"), new RegExp(fixture.filename.replaceAll(".", "\\.")));
      assert.match(response.headers.get("cache-control"), /no-store/);
      assert.equal(createHash("sha256").update(Buffer.from(await response.arrayBuffer())).digest("hex"), fixture.sha256);
      const preview = await request(`/api/documents/${id}/original?preview=1`, accounts.member.jar);
      assert.equal(preview.status, fixture.preview ? 200 : 415);
      if (fixture.preview) assert.match(preview.headers.get("content-type"), /application\/pdf/);
      const page = await request(`/documents/${id}`, accounts.member.jar); const html = await page.text(); assert.equal(page.status, 200);
      assert.equal(html.includes('aria-label="PDF reader"'), fixture.preview);
    });
  }
  await check("member publish denial and no phantom upload", async () => {
    const fixture = manifest[0]; const bytes = await fs.readFile(path.join(root, "fixtures/originals", fixture.filename));
    await assert.rejects(() => publishWithClient(accounts.member.client, { offeringId: fixture.offeringId, title: "Denied member upload" }, new File([bytes], fixture.filename, { type: fixture.mimeType })));
    const noFile = await accounts.curator.client.from("documents").insert({ offering_id: fixture.offeringId, title: "Must fail", original_filename: "absent.pdf", file_type: "pdf", size_bytes: 10, storage_path: "92000000-0000-4000-8000-000000000001.pdf", published: true, uploaded_by: accounts.curator.id });
    assert.equal(noFile.error?.code, "23514");
  });
  await check("missing original and public metadata boundary", async () => {
    const missing = await request("/api/documents/92000000-0000-4000-8000-000000000001/original", accounts.member.jar); assert.equal(missing.status, 404);
    const data = await client().from("catalog_documents").select("*"); assert.ifError(data.error); assert.ok(data.data.length >= 3);
    for (const row of data.data) for (const secret of ["storage_path", "uploaded_by", "student_id", "original_filename"]) assert.equal(Object.hasOwn(row, secret), false);
  });
  await check("unpublished original denied to member and hidden from catalog", async () => {
    const id = documents[0];
    const targetDoc = await accounts.curator.client.from("documents").select("storage_path").eq("id", id).single(); assert.ifError(targetDoc.error);
    const unpublish = await accounts.curator.client.from("documents").update({ published: false }).eq("id", id); assert.ifError(unpublish.error);
    try {
      assert.ok((await accounts.member.client.storage.from("learning-materials").download(targetDoc.data.storage_path, { cacheNonce: String(Date.now()) }, { cache: "no-store" })).error);
      const freshSession = client();
      assert.ifError((await freshSession.auth.signInWithPassword({ email: accounts.member.email, password: accounts.member.password })).error);
      assert.ok((await freshSession.storage.from("learning-materials").download(targetDoc.data.storage_path)).error);
      assert.equal((await request(`/api/documents/${id}/original`, accounts.member.jar)).status, 404);
      const catalog = await client().from("catalog_documents").select("id").eq("id", id); assert.ifError(catalog.error); assert.equal(catalog.data.length, 0);
      assert.ifError((await accounts.curator.client.storage.from("learning-materials").download(targetDoc.data.storage_path)).error);
    } finally { assert.ifError((await accounts.curator.client.from("documents").update({ published: true }).eq("id", id)).error); }
  });
  await check("failed publication removes its uploaded original", async () => {
    const bucket = accounts.curator.client.storage.from("learning-materials");
    const before = await bucket.list(); assert.ifError(before.error);
    const fixture = manifest[0], bytes = await fs.readFile(path.join(root, "fixtures/originals", fixture.filename));
    await assert.rejects(() => publishWithClient(accounts.curator.client, { offeringId: "93000000-0000-4000-8000-000000000001", title: "Invalid offering must clean up" }, new File([bytes], fixture.filename, { type: fixture.mimeType })));
    const after = await bucket.list(); assert.ifError(after.error);
    assert.deepEqual(after.data.map((item) => item.name).sort(), before.data.map((item) => item.name).sort());
  });
  await check("Auth logout, app login and fresh unauthenticated denial", async () => {
    // The client logout button calls this same Auth operation then does a full navigation.
    await accounts.member.client.auth.signOut({ scope: "local" });
    const login = await submit("/auth/login", accounts.member.jar, { email: accounts.member.email, password: accounts.member.password, next: "/library" });
    assert.ok([303, 307].includes(login.status));
    assert.equal((await request(`/api/documents/${documents[0]}/original`)).status, 401);
  });
} catch (error) { failures.push("fixture setup/runtime"); console.error("FAIL fixture setup/runtime; inspect ignored fixture state. No credentials printed.", { code: error.code ?? null, status: error.status ?? null }); }
finally { await saveState(); }
console.log(JSON.stringify({ target, run, fixtureUsers: Object.values(accounts).filter((user) => user.id).length, publishedOriginals: documents.length, failedChecks: failures, manualChecksRemaining: ["desktop/mobile native PDF viewer", "curator upload through UI", "Office opening", "logout UI and private reader clearing"] }));
process.exitCode = failures.length ? 1 : 0;
