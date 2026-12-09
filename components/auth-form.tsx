import Link from "next/link";
import { loginAction, registerAction, completeProfileAction } from "@/lib/auth/actions";
import { safeNext } from "@/lib/auth/validation";
import { SubmitButton } from "./submit-button";
import { Brand, DesignIcon, Waves } from "./design";
import { PasswordField } from "./password-field";

export function AuthForm({ mode, error, next, signedOut }: { mode: "login" | "register" | "profile"; error?: string; next?: string; signedOut?: boolean }) {
  const destination = safeNext(next);
  const login = mode === "login";
  const title = login ? "Sign in to your account" : mode === "register" ? "Create your account" : "Complete your profile";
  const action = login ? loginAction : mode === "register" ? registerAction : completeProfileAction;
  return <div className="auth-layout">
    <aside className="auth-aside">
      <Waves variant="auth" />
      <div className="auth-brand"><Brand auth /><span className="pill">Demo library</span></div>
      <div className="auth-welcome"><h2>{login ? "Welcome back." : <>Join the KBU<br />learning community.</>}</h2><p>{login ? "Continue your learning journey with NoteShare KBU." : "Create your account and keep shared course materials within reach."}</p>
        <div className="auth-examples" aria-hidden="true"><div className="example-card"><span className="icon-tile"><DesignIcon name="auth-document" /></span><div><strong>Read shared notes</strong><small>Original PDF previews</small></div><span className="pill">PDF</span></div><div className="example-card"><span className="icon-tile"><DesignIcon name="auth-reading" /></span><div><strong>Learn your way</strong><small>Word &amp; Excel originals</small></div><span className="pill">Download</span></div></div>
      </div>
      <p className="auth-aside-note">Student-led learning resources<span>NoteShare KBU</span></p>
    </aside>
    <section className="auth-panel">
      <Link className="back-link" href="/"><DesignIcon name="back" />Back to home</Link><h1>{title}</h1>
      <p className="muted">{login ? "Sign in with your email to read and download shared materials." : "Use fictional details for this controlled demo. Registration does not verify university enrollment."}</p>
      {signedOut && <p className="notice">You are signed out.</p>}
      {error && <p className="error-notice" role="alert">{error}</p>}
      <form action={action} className="stack">
        <input type="hidden" name="next" value={destination} />
        {!login && <>
          <label>Display name<span className="input-with-icon"><DesignIcon name="user" /><input name="displayName" autoComplete="nickname" maxLength={80} placeholder="Choose your display name" required /></span></label>
          <label>Student ID<span className="input-with-icon"><DesignIcon name="student-id" /><input name="studentId" type="text" inputMode="numeric" autoComplete="off" pattern="(2[0-9]|30)[0-9]{10}" minLength={12} maxLength={12} aria-describedby="student-id-help" placeholder="Enter your fictional 12-digit ID" required /></span></label>
          <p id="student-id-help" className="field-help">12 digits, starting with 20–30. One ID per account; it cannot be changed after activation.</p>
        </>}
        {mode !== "profile" && <>
          <label>Email<span className="input-with-icon"><DesignIcon name="email" /><input name="email" type="email" autoComplete="email" maxLength={254} placeholder="Enter your email" required /></span></label>
          <PasswordField register={!login} />
          {!login && <><p className="field-help">Use at least 8 characters.</p><PasswordField confirm register /></>}
        </>}
        <SubmitButton>{login ? "Sign in" : mode === "register" ? "Create account" : "Activate profile"}</SubmitButton>
      </form>
      {login ? <p className="form-footer">New here? <Link href={`/auth/sign-up?${new URLSearchParams({ next: destination })}`}>Create a demo account</Link></p> : mode === "register" ? <p className="form-footer">Already have an account? <Link href={`/auth/login?${new URLSearchParams({ next: destination })}`}>Sign in</Link></p> : null}
      <p className="field-help">Email confirmation and password recovery are unavailable in this demo.</p>
    </section>
  </div>;
}
