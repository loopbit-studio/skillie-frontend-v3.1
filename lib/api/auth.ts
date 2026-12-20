// Auth form actions, run in the browser and backed by /api/auth/*. Each
// returns the next form state; `redirectTo` asks the form to navigate (see
// hooks/use-api-action.ts).

import { legalVersion } from "@/lib/legal"

import { api } from "./client"
import type { SessionUser } from "./types"

const text = (form: FormData, name: string) => String(form.get(name) ?? "")

export async function logout() {
  await api("/auth/logout", { method: "POST" })
}

/** Withdraws consent and deletes the signed-in account. See `privacyApiReady` in lib/legal.ts. */
export async function deleteAccount() {
  return api("/account", { method: "DELETE" })
}

/** Which texts the person agreed to, and the language they read them in. */
const consent = { version: legalVersion, language: "en" }

/** Google sign-up, after the consent boxes are ticked. */
export const googleSignupUrl = `/api/auth/google?${new URLSearchParams({
  consent: consent.version,
  language: consent.language,
})}`

export type SignupState = {
  error?: string
  field?: "name" | "email" | "password"
  /** What was typed, so the form can be shown again filled in. */
  values?: { name: string; email: string; agreed: boolean }
  redirectTo?: string
}

export async function signupAction(_previous: SignupState, form: FormData): Promise<SignupState> {
  // The boxes are required, so both are ticked whenever the form shows them.
  const agreed = form.has("privacyConsent") && form.has("termsAccepted")
  const values = { name: text(form, "name"), email: text(form, "email"), agreed }
  const result = await api<{ email: string; delivery: "sent" | "logged" | "failed" }>("/auth/signup", {
    method: "POST",
    body: {
      name: values.name,
      email: values.email,
      password: text(form, "password"),
      consent: agreed ? consent : undefined,
    },
  })
  if (!result.ok) {
    const field = result.field as SignupState["field"]
    return { error: result.message, field, values }
  }

  const params = new URLSearchParams({ email: result.data.email })
  if (result.data.delivery !== "sent") params.set("delivery", result.data.delivery)
  return { values, redirectTo: `/signup/check-email?${params}` }
}

export type LoginState = {
  error?: string
  email?: string
  /** Set when the password was right but the email isn't confirmed yet. */
  unverified?: boolean
  redirectTo?: string
}

export async function loginAction(_previous: LoginState, form: FormData): Promise<LoginState> {
  const email = text(form, "email")
  const result = await api<{ user: SessionUser }>("/auth/login", {
    method: "POST",
    body: { email, password: text(form, "password") },
  })
  if (!result.ok) {
    return { email, error: result.message, unverified: result.code === "unverified" || undefined }
  }
  return { email, redirectTo: "/dashboard" }
}

export type ForgotPasswordState = { email?: string; message?: string; error?: string }

export async function requestPasswordResetAction(
  _previous: ForgotPasswordState,
  form: FormData
): Promise<ForgotPasswordState> {
  const email = text(form, "email")
  const result = await api<{ message: string }>("/auth/forgot-password", { method: "POST", body: { email } })
  return result.ok ? { email, message: result.data.message } : { email, error: result.message }
}

export type ResetPasswordState = {
  error?: string
  /** The error is about the password itself, not the link or the server. */
  passwordError?: boolean
  /** The link is unknown, used or expired. */
  badLink?: boolean
  redirectTo?: string
}

export async function resetPasswordAction(
  _previous: ResetPasswordState,
  form: FormData
): Promise<ResetPasswordState> {
  const result = await api("/auth/reset-password", {
    method: "POST",
    body: { token: text(form, "token"), password: text(form, "password") },
  })
  if (result.ok) return { redirectTo: "/login?password=changed" }
  return {
    error: result.message,
    passwordError: result.field === "password",
    badLink: result.code === "invalid_token",
  }
}

export type VerifyState = { error?: string; redirectTo?: string }

/** The "Confirm my email" button on the page the verification link opens. */
export async function verifyEmailAction(_previous: VerifyState, form: FormData): Promise<VerifyState> {
  const result = await api<{ user: SessionUser }>("/auth/verify-email", {
    method: "POST",
    body: { token: text(form, "token") },
  })
  if (!result.ok) return { error: result.message }
  return { redirectTo: "/dashboard/profile" }
}

export type ResendState = { message?: string; error?: string }

export async function resendVerificationAction(_previous: ResendState, form: FormData): Promise<ResendState> {
  const result = await api<{ message: string }>("/auth/resend-verification", {
    method: "POST",
    body: { email: text(form, "email") },
  })
  return result.ok ? { message: result.data.message } : { error: result.message }
}
