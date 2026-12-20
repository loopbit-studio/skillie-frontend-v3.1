import type { Metadata } from "next"

import { previewOnly } from "@/lib/previews"
import { cn } from "@/lib/utils"
import base from "@/components/landing/base.module.css"
import { display } from "@/components/landing/fonts"

export const metadata: Metadata = {
  title: "Section versions · Skill Otter",
  robots: { index: false, follow: false },
}

/** Internal preview pages for the landing-page section versions. */
export default function ReferenceLayout({ children }: { children: React.ReactNode }) {
  previewOnly()
  return <div className={cn(base.theme, display.variable)}>{children}</div>
}
