import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { passwordResetReady } from "@/lib/features"
import { BoldAuthPage } from "@/components/auth-bold/bold-auth-page"
import { ForgotPasswordForm } from "@/components/password-reset-forms"

export const metadata: Metadata = {
  title: "Forgot password · Skill Otter",
  robots: { index: false },
}

export default function Page() {
  if (!passwordResetReady) notFound()
  return (
    <BoldAuthPage>
      <ForgotPasswordForm />
    </BoldAuthPage>
  )
}
