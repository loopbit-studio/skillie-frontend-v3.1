"use client"

import { useState, useTransition } from "react"

import { api } from "@/lib/api/client"
import type { ResumeSummary, SessionUser, UserProfile } from "@/lib/api/types"
import { Button } from "@/components/ui/button"

/** Puts everything the API returns about the signed-in user into one .json file. */
export function DownloadDataButton() {
  const [error, setError] = useState("")
  const [pending, startTransition] = useTransition()

  function download() {
    setError("")
    startTransition(async () => {
      const [account, profile, resumes] = await Promise.all([
        api<{ user: SessionUser }>("/auth/me"),
        api<UserProfile>("/profile"),
        api<{ resumes: ResumeSummary[] }>("/resumes"),
      ])
      // All or nothing: a file with a part missing would look complete.
      if (!account.ok) return setError(account.message)
      if (!profile.ok) return setError(profile.message)
      if (!resumes.ok) return setError(resumes.message)

      const data = {
        exportedAt: new Date().toISOString(),
        account: account.data.user,
        profile: profile.data,
        resumes: resumes.data.resumes,
      }
      const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }))
      const link = document.createElement("a")
      link.href = url
      link.download = "skill-otter-data.json"
      link.click()
      // Revoking straight away can cancel the download in some browsers.
      setTimeout(() => URL.revokeObjectURL(url), 10_000)
    })
  }

  return (
    <div className="flex flex-col items-start gap-2 md:items-end">
      <Button type="button" variant="outline" disabled={pending} onClick={download}>
        {pending ? "Preparing…" : "Download my data"}
      </Button>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
