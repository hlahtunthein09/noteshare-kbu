"use client";
import { useState } from "react";
import { DesignIcon } from "./design";

export function PasswordField({ confirm = false, register = false }: { confirm?: boolean; register?: boolean }) {
  const [visible, setVisible] = useState(false);
  const id = confirm ? "confirm-password" : "password";
  return <label htmlFor={id}>{confirm ? "Confirm password" : "Password"}<span className="input-with-icon">
    <DesignIcon name="lock" />
    <input id={id} name={confirm ? "confirmPassword" : "password"} type={visible ? "text" : "password"} autoComplete={register ? "new-password" : "current-password"} minLength={register ? 8 : 1} maxLength={128} placeholder={confirm ? "Re-enter your password" : register ? "Create a password" : "Enter your password"} required />
    <button type="button" className="password-toggle" aria-label={`${visible ? "Hide" : "Show"} ${confirm ? "confirmation password" : "password"}`} aria-controls={id} aria-pressed={visible} onClick={() => setVisible(!visible)}><DesignIcon name="eye" /></button>
  </span></label>;
}
