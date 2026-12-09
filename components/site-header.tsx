import Link from "next/link";
import { getMember } from "@/lib/auth/member";
import { LogoutButton } from "./logout-button";
import { Brand, DesignIcon } from "./design";

export async function SiteHeader() {
  const member = await getMember();
  const guest = member.status === "guest" || member.status === "unavailable";
  return <header className={`site-header${guest ? " guest-header" : " student-header"}`}>
    <Brand />
    <nav aria-label="Main navigation">
      {member.admin && <Link href="/admin">Curator</Link>}
      {guest ? <>
        <span className="role-badge guest-badge"><DesignIcon name="guest" />Guest</span>
        <Link className="button compact" href="/auth/login">Sign in</Link>
      </> : <>
        {member.eligible && <span className="role-badge student-badge" aria-label={member.admin ? "Student, team curator" : "Student"} title={member.admin ? "Student · Team curator" : "Student"}><DesignIcon name="member" /></span>}
        <Link className="account-link" href={member.eligible ? "/account" : "/complete-profile"}>{member.eligible ? "My account" : "Complete profile"}</Link>
        <LogoutButton />
      </>}
    </nav>
  </header>;
}
