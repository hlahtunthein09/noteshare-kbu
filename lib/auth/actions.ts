"use server";

import { redirect } from "next/navigation";
import { createClient } from "../supabase/server";
import { parseProfile, parseRegistration, safeNext } from "./validation";

function fail(path: string, message: string, next: string): never {
  redirect(`${path}?${new URLSearchParams({ error: message, next })}`);
}

export async function registerAction(form: FormData) {
  const next = safeNext(form.get("next"));
  let input;
  try { input = parseRegistration(Object.fromEntries(form)); }
  catch (error) { fail("/auth/sign-up", error instanceof Error ? error.message : "Check your registration details.", next); }
  let registrationReady = false;
  try {
    const settings = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/settings`, {
      headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY! }, cache: "no-store",
    });
    registrationReady = settings.ok && (await settings.json()).mailer_autoconfirm === true;
  } catch { /* Fail closed: never trigger confirmation emails for this demo. */ }
  if (!registrationReady) fail("/auth/sign-up", "Demo registration is waiting for operator setup. No confirmation email was sent.", next);
  const client = await createClient();
  // No Student ID or admin flag in Auth metadata. Activation owns private identity.
  const result = await client.auth.signUp({ email: input.email, password: input.password });
  if (result.error) fail("/auth/sign-up", "Registration could not be completed. Try signing in if you already have an account.", next);
  if (!result.data.session) fail("/auth/login", "Account created, but sign-in is unavailable until the demo operator completes Auth setup. No email verification is claimed.", next);
  const activation = await client.rpc("activate_student_profile", { display_name_input: input.displayName, student_id_input: input.studentId });
  if (activation.error) fail("/complete-profile", activation.error.code === "23505" ? "This Student ID cannot be used. Check the ID or use another fictional demo ID." : "Your account exists, but your profile could not be completed. Try again.", next);
  redirect(next);
}

export async function loginAction(form: FormData) {
  const next = safeNext(form.get("next"));
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  if (!email || email.length > 254 || !password || password.length > 128) fail("/auth/login", "Enter your email and password.", next);
  const client = await createClient();
  const result = await client.auth.signInWithPassword({ email, password });
  if (result.error || !result.data.user || result.data.user.is_anonymous) fail("/auth/login", "Could not sign in. Check your email and password.", next);
  const eligibility = await client.rpc("is_eligible_member");
  if (eligibility.error) fail("/auth/login", "Could not check your profile. Try again.", next);
  if (eligibility.data !== true) redirect(`/complete-profile?${new URLSearchParams({ next })}`);
  redirect(next);
}

export async function completeProfileAction(form: FormData) {
  const next = safeNext(form.get("next"));
  let input;
  try { input = parseProfile(Object.fromEntries(form)); }
  catch (error) { fail("/complete-profile", error instanceof Error ? error.message : "Check your profile.", next); }
  const client = await createClient();
  const user = await client.auth.getUser();
  if (user.error || !user.data.user || user.data.user.is_anonymous) redirect("/auth/login");
  const result = await client.rpc("activate_student_profile", { display_name_input: input.displayName, student_id_input: input.studentId });
  if (result.error) fail("/complete-profile", result.error.code === "23505" ? "This Student ID cannot be used. Check the ID or use another fictional demo ID." : "Profile could not be completed. The Student ID is immutable after activation.", next);
  redirect(next);
}

export async function logoutAction() {
  const client = await createClient();
  const result = await client.auth.signOut({ scope: "local" });
  if (result.error) redirect("/account?error=Sign-out%20failed.%20Try%20again.");
  // Full navigation discards the private reader and any browser object URLs.
  redirect("/auth/login?signedOut=1");
}
