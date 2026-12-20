import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { passwordResetReady } from "@/lib/features"
import { BoldAuthPage } from "@/components/auth-bold/bold-auth-page"
import { ResetPasswordForm } from "@/components/password-reset-forms"

export const metadata: Metadata = {
  title: "Choose a new password · Skill Otter",
  // The URL carries a one-time token.
  referrer: "no-referrer",
  robots: { index: false },
}

export default function Page({ searchParams }: PageProps<"/reset-password">) {
  if (!passwordResetReady) notFound()
  return (
    <BoldAuthPage>
      <Suspense fallback={null}>
        {searchParams.then((params) => (
          <ResetPasswordForm token={typeof params.token === "string" ? params.token : ""} />
        ))}
      </Suspense>
    </BoldAuthPage>
  )
}
