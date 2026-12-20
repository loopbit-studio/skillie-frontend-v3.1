"use client"

import { useEffect } from "react"

import { DashboardMessage } from "@/components/dashboard-message"
import { Button } from "@/components/ui/button"

export default function DashboardError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <DashboardMessage title="We couldn't load this page" action={<Button onClick={() => retry()}>Try again</Button>}>
      It&apos;s a problem on our side, not yours. Please try again in a moment.
    </DashboardMessage>
  )
}
