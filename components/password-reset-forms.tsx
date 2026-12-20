"use client"

import * as React from "react"
import { Mail01Icon } from "@hugeicons/core-free-icons"

import { requestPasswordResetAction, resetPasswordAction } from "@/lib/api/auth"
import { useApiAction } from "@/hooks/use-api-action"
import { AuthAlert, AuthLink, IconField, PasswordField } from "@/components/auth-fields"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"

/** /forgot-password: ask for a reset link by email. */
export function ForgotPasswordForm() {
  const [state, action, pending] = React.useActionState(requestPasswordResetAction, {})

  return (
    <div className="flex w-full flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-semibold text-foreground">
          Forgot your <mark>password?</mark>
        </h1>
        <p className="text-sm text-muted-foreground">
          Enter your account&apos;s email and we&apos;ll send you a link to choose a new one.
        </p>
      </div>

      {state.error && <AuthAlert>{state.error}</AuthAlert>}
      {state.message && <AuthAlert tone="info">{state.message}</AuthAlert>}

      {/* `key` re-mounts the field after an answer so the email stays filled in. */}
      <form action={action} key={state.email ?? ""}>
        <FieldGroup className="gap-6">
          <IconField
            id="email"
            label="Email"
            icon={Mail01Icon}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            defaultValue={state.email}
            required
          />
          <Button type="submit" className="mt-2 w-full" disabled={pending}>
            {pending ? "Sending…" : "Send the link"}
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            Remembered it? <AuthLink href="/login">Log in</AuthLink>
          </p>
        </FieldGroup>
      </form>
    </div>
  )
}

/** /reset-password: the page the emailed link opens. */
export function ResetPasswordForm({ token }: { token: string }) {
  const [state, action, pending] = useApiAction(resetPasswordAction, {})

  return (
    <div className="flex w-full flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-semibold text-foreground">
          Choose a new <mark>password</mark>
        </h1>
        <p className="text-sm text-muted-foreground">You&apos;ll use it to log in from now on.</p>
      </div>

      {!token || state.badLink ? (
        <>
          <AuthAlert>{state.error ?? "This link is incomplete. Open the link from the email again."}</AuthAlert>
          <p className="text-sm text-muted-foreground">
            <AuthLink href="/forgot-password">Get a new link</AuthLink>
          </p>
        </>
      ) : (
        <form action={action}>
          <FieldGroup className="gap-6">
            {state.error && !state.passwordError && <AuthAlert>{state.error}</AuthAlert>}
            <input type="hidden" name="token" value={token} />
            <PasswordField
              label="New password"
              autoComplete="new-password"
              placeholder="Create a password"
              minLength={8}
              maxLength={128}
              hint="At least 8 characters."
              error={state.passwordError ? state.error : undefined}
              required
            />
            <Button type="submit" className="mt-2 w-full" disabled={pending}>
              {pending ? "Saving…" : "Save my new password"}
            </Button>
          </FieldGroup>
        </form>
      )}
    </div>
  )
}
