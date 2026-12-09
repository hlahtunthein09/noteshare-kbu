export function safeNext(value: unknown): string {
  if (typeof value !== "string" || /[\\\u0000-\u001f\u007f]/.test(value) || !/^\/(library|documents|admin|account)(\/|\?|$)/.test(value)) return "/library";
  return value;
}

export function parseProfile(input: Record<string, unknown>) {
  const displayName = typeof input.displayName === "string" ? input.displayName.trim() : "";
  const studentId = input.studentId;
  if (!displayName || displayName.length > 80 || /[\u0000-\u001f\u007f]/.test(displayName)) throw new Error("Use a single-line display name of 1–80 characters.");
  if (typeof studentId !== "string" || studentId.length !== 12 || !/^(2[0-9]|30)[0-9]{10}$/.test(studentId)) throw new Error("Use exactly 12 digits with a prefix from 20 to 30.");
  return { displayName, studentId };
}

export function parseRegistration(input: Record<string, unknown>) {
  const profile = parseProfile(input);
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const password = input.password;
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Enter a valid email address.");
  if (typeof password !== "string" || password.length < 8 || password.length > 128) throw new Error("Use a password of 8–128 characters.");
  if (password !== input.confirmPassword) throw new Error("Passwords do not match.");
  return { email, password, ...profile };
}
