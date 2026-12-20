import type { Metadata } from "next"

import { previewOnly } from "@/lib/previews"
import { cn } from "@/lib/utils"
import { loud } from "@/components/landing-v2/fonts"
import { LandingV2 } from "@/components/landing-v2/page"
import s from "@/components/landing-v2/v2.module.css"

export const metadata: Metadata = {
  title: "Skill Otter — Pick a job. Close the gap. Prove it.",
  description:
    "Skill Otter shows you which skills your dream role needs, which ones you're missing, and how to turn what you learn into proof a recruiter can actually check.",
  // A redesign under review while `/` is rebuilt; keep it out of search results.
  robots: { index: false, follow: false },
}

/** Redesigned landing page (loud & graphic, for Gen Z learners in India). `/` is untouched. */
export default function LandingPage() {
  previewOnly()
  return (
    <div className={cn(s.page, loud.variable)}>
      <LandingV2 />
    </div>
  )
}
