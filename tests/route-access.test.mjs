import assert from "node:assert/strict";
import test from "node:test";
import { requiresSession } from "../lib/auth/route-access.ts";

test("catalog and auth pages remain browsable to guests", () => {
  for (const path of ["/", "/library", "/library/major/subject", "/documents/id", "/auth/login", "/auth/sign-up", "/administrator"]) assert.equal(requiresSession(path), false, path);
});

test("only explicit private route prefixes require a session", () => {
  for (const path of ["/protected", "/protected/account", "/admin", "/admin/documents", "/account", "/account/profile", "/complete-profile"]) assert.equal(requiresSession(path), true, path);
});
