"use client"

import { useEffect } from "react"
import Link from "next/link"

import { MessagePage, primaryAction, secondaryAction } from "@/components/message-page"

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <MessagePage
      title="Something went wrong"
      actions={
        <>
          <button type="button" className={primaryAction} onClick={() => retry()}>
            Try again
          </button>
          <Link href="/" className={secondaryAction}>
            Go to the home page
          </Link>
        </>
      }
    >
      <p>It&apos;s a problem on our side, not yours. Please try again in a moment.</p>
    </MessagePage>
  )
}
