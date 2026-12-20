"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"
import { Mail01Icon, UserIcon } from "@hugeicons/core-free-icons"

import { googleSignupUrl, signupAction } from "@/lib/api/auth"
import { showLegalLinks } from "@/lib/legal"
import { useApiAction } from "@/hooks/use-api-action"
import { AuthAlert, AuthLink, IconField, PasswordField, SocialSignIn } from "@/components/auth-fields"
import { ConsentFields } from "@/components/consent-fields"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"

/** The job picked on the home page (`/signup?role=…`), so the choice isn't lost here. */
function ChosenRole() {
  const role = useSearchParams().get("role")?.trim().slice(0, 60)
  if (!role) return null
  return (
    <AuthAlert tone="info">
      Your target role: <strong className="font-semibold wrap-anywhere">{role}</strong>. Start with your profile and
      a resume for it today. Its roadmap is coming soon.
    </AuthAlert>
  )
}

/** The backend sends new Google users here when they started from the login page. */
function GoogleNeedsSignup() {
  if (useSearchParams().get("error") !== "google_new") return null
  return (
    <AuthAlert tone="info">
      You don&apos;t have a Skill Otter account with that Google account yet. To create one, read the notice below, tick
      both boxes and choose Google.
    </AuthAlert>
  )
}

/** Google creates the account too, so it needs the same two boxes as the form's button. */
function continueWithGoogle(event: React.MouseEvent<HTMLElement>) {
  event.preventDefault()
  const unticked = event.currentTarget.closest("form")?.querySelector<HTMLInputElement>("[type=checkbox]:invalid")
  if (unticked) unticked.reportValidity()
  else window.location.assign(googleSignupUrl)
}

export function SignupForm() {
  const [state, action, pending] = useApiAction(signupAction, {})
  const errorFor = (field: "name" | "email" | "password") =>
    state.field === field ? state.error : undefined

  return (
    <div className="flex w-full flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-semibold text-foreground">
          Create your <mark>account</mark>
        </h1>
        <p className="text-sm text-muted-foreground">
          Free for up to 3 resumes. We&apos;ll email you a link to confirm your address.
        </p>
      </div>

      <React.Suspense fallback={null}>
        <GoogleNeedsSignup />
        <ChosenRole />
      </React.Suspense>

      {state.error && !state.field && <AuthAlert>{state.error}</AuthAlert>}

      {/* `key` re-mounts the fields after an error so they show what was typed. */}
      <form action={action} key={JSON.stringify(state.values ?? {})}>
        <FieldGroup className="gap-6">
          <IconField
            id="name"
            label="Full name"
            icon={UserIcon}
            autoComplete="name"
            placeholder="Your name"
            maxLength={80}
            defaultValue={state.values?.name}
            error={errorFor("name")}
            required
          />
          <IconField
            id="email"
            label="Email"
            icon={Mail01Icon}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            defaultValue={state.values?.email}
            error={errorFor("email")}
            required
          />
          <PasswordField
            autoComplete="new-password"
            placeholder="Create a password"
            minLength={8}
            maxLength={128}
            hint="At least 8 characters."
            error={errorFor("password")}
            required
          />

          {showLegalLinks && <ConsentFields ticked={state.values?.agreed} />}

          <Button type="submit" className="mt-2 w-full" disabled={pending}>
            {pending ? "Creating account…" : "Create account"}
          </Button>

          <SocialSignIn onGoogleClick={showLegalLinks ? continueWithGoogle : undefined} />

          <p className="text-center text-sm text-muted-foreground">
            Already have an account? <AuthLink href="/login">Log in</AuthLink>
          </p>
        </FieldGroup>
      </form>
    </div>
  )
}
