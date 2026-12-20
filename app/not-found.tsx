import type { Metadata } from "next"
import Link from "next/link"

import { MessagePage, primaryAction, secondaryAction } from "@/components/message-page"

export const metadata: Metadata = {
  title: "Page not found · Skill Otter",
}

export default function NotFound() {
  return (
    <MessagePage
      title="Page not found"
      actions={
        <>
          <Link href="/" className={primaryAction}>
            Go to the home page
          </Link>
          <Link href="/dashboard" className={secondaryAction}>
            Open my dashboard
          </Link>
        </>
      }
    >
      <p>The link may be old, or the address may have a typo.</p>
    </MessagePage>
  )
}
