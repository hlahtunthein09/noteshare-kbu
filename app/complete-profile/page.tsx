import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth-form";
import { getMember } from "@/lib/auth/member";
import { safeNext } from "@/lib/auth/validation";
export default async function ProfilePage({ searchParams }: { searchParams: Promise<{ error?: string; next?: string }> }) {
  const params = await searchParams;
  const member = await getMember();
  if (member.status === "guest") redirect("/auth/login");
  if (member.status === "unavailable") return <p role="alert" className="error-notice">Your account is unavailable. Try again shortly.</p>;
  if (member.eligible) redirect(safeNext(params.next));
  return <AuthForm mode="profile" error={params.error} next={params.next} />;
}
