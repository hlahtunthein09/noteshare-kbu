// Redirects are UX only. getMember() and database/storage RLS authorize access.
export function requiresSession(pathname: string): boolean {
  return ["/protected", "/admin", "/account", "/complete-profile"].some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}
