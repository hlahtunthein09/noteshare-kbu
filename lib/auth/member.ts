import "server-only";
import { createClient } from "../supabase/server";
import type { MemberState } from "../contracts";

/** Request-scoped, fail-closed. Never derive eligibility or roles from user metadata. */
export async function getMember(): Promise<MemberState> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();
    if (error) return error.name === "AuthSessionMissingError"
      ? { status: "guest", eligible: false, admin: false }
      : { status: "unavailable", eligible: false, admin: false };
    if (!data.user || data.user.is_anonymous) return { status: "guest", eligible: false, admin: false };

    const eligibility = await supabase.rpc("is_eligible_member");
    if (eligibility.error) return { status: "unavailable", eligible: false, admin: false };
    if (eligibility.data !== true) return { status: "incomplete", userId: data.user.id, eligible: false, admin: false };

    const role = await supabase.rpc("is_admin");
    if (role.error) return { status: "unavailable", eligible: false, admin: false };
    return { status: "member", userId: data.user.id, eligible: true, admin: role.data === true };
  } catch {
    return { status: "unavailable", eligible: false, admin: false };
  }
}
