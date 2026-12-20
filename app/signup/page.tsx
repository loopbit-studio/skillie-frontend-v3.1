import type { Metadata } from "next"

import { BoldAuthPage } from "@/components/auth-bold/bold-auth-page"
import { SignupForm } from "@/components/signup-form"

export const metadata: Metadata = {
  title: "Sign up · Skill Otter",
}

export default function Page() {
  return (
    <BoldAuthPage>
      <SignupForm />
    </BoldAuthPage>
  )
}
