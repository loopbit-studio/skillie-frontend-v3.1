"use client"

import { useRef, useState, useTransition } from "react"
import { useRouter } from "next/navigation"

import { deleteAccount } from "@/lib/api/auth"
import { Button } from "@/components/ui/button"

/** One question, then it's done: leaving must be as easy as joining (DPDP Act s. 6(4)). */
export function DeleteAccountButton() {
  const router = useRouter()
  const dialog = useRef<HTMLDialogElement>(null)
  const [error, setError] = useState("")
  const [pending, startTransition] = useTransition()

  function confirm() {
    setError("")
    startTransition(async () => {
      const result = await deleteAccount()
      if (!result.ok) return setError(result.message)
      router.replace("/login?account=deleted")
      // Drop cached pages that belonged to the deleted account.
      router.refresh()
    })
  }

  return (
    <>
      <Button
        type="button"
        variant="destructive"
        onClick={() => {
          setError("")
          dialog.current?.showModal()
        }}
      >
        Delete my account
      </Button>

      <dialog
        ref={dialog}
        aria-labelledby="delete-account-title"
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-[1.25rem] bg-card p-6 text-card-foreground shadow-elevation-2 backdrop:bg-ink/50"
      >
        <div className="flex flex-col gap-4">
          <h2 id="delete-account-title" className="font-heading text-lg font-semibold">
            Delete your account?
          </h2>
          <p className="text-sm text-muted-foreground">
            This takes back your consent, removes your profile and all your resumes, and logs you out. It can&apos;t be
            undone.
          </p>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <div className="flex flex-wrap justify-end gap-2">
            <Button type="button" variant="ghost" autoFocus onClick={() => dialog.current?.close()}>
              Keep my account
            </Button>
            <Button type="button" variant="destructive" disabled={pending} onClick={confirm}>
              {pending ? "Deleting…" : "Delete my account"}
            </Button>
          </div>
        </div>
      </dialog>
    </>
  )
}
