import type { Metadata } from "next"
import Link from "next/link"

import { boardUrl, legal, privacyApiReady, showLegalLinks } from "@/lib/legal"
import { cn } from "@/lib/utils"
import { DashboardHeader } from "@/components/dashboard-header"
import { DeleteAccountButton } from "@/components/settings/delete-account-button"
import { DownloadDataButton } from "@/components/settings/download-data-button"
import { buttonVariants } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Settings · Skill Otter",
}

const linkClass =
  "rounded-sm font-medium text-primary underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"

const deleteSubject = "Take back my consent and delete my Skill Otter account"

/** The contact email, or a visible gap while lib/legal.ts is incomplete (never in production). */
function ContactEmail() {
  if (!legal.email) return <mark className="rounded px-1">[Add contact email]</mark>
  return (
    <a className={linkClass} href={`mailto:${legal.email}`}>
      {legal.email}
    </a>
  )
}

function Setting({
  title,
  action,
  children,
}: {
  title: string
  action?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col items-start gap-4 rounded-[1.25rem] bg-card p-5 ring-1 ring-border md:flex-row md:items-center md:justify-between md:gap-8 md:p-6">
      <div className="flex max-w-2xl flex-col gap-1.5 text-sm text-muted-foreground">
        <h2 className="font-heading text-base font-semibold text-foreground">{title}</h2>
        {children}
      </div>
      {action}
    </section>
  )
}

export default function Page() {
  return (
    <>
      <DashboardHeader title="Settings" />
      <div className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col gap-6 px-4 pt-2 pb-10 md:px-6">
        <div className="flex flex-col gap-1">
          <h1 className="font-heading text-xl font-semibold">Privacy and data</h1>
          <p className="text-sm text-muted-foreground">
            See, correct, download or delete the data Skill Otter holds about you.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <Setting
            title="Correct your details"
            action={
              <Link href="/dashboard/profile" className={cn(buttonVariants({ variant: "outline" }))}>
                Edit profile
              </Link>
            }
          >
            <p>Change your profile here. You can edit each resume from your dashboard.</p>
          </Setting>

          <Setting title="Download your data" action={<DownloadDataButton />}>
            <p>
              Get your account details, profile and resumes in one file. It&apos;s a .json file, which any text editor
              can open. To get a resume as a PDF, use its menu on your dashboard.
            </p>
          </Setting>

          {/* Both need the contact details, so production hides them until those are filled in. */}
          {showLegalLinks && (
            <>
              <Setting
                title="Take back your consent and delete your account"
                action={
                  privacyApiReady ? (
                    <DeleteAccountButton />
                  ) : (
                    legal.email && (
                      <a
                        href={`mailto:${legal.email}?subject=${encodeURIComponent(deleteSubject)}`}
                        className={cn(buttonVariants({ variant: "destructive" }))}
                      >
                        Email us to delete
                      </a>
                    )
                  )
                }
              >
                <p>
                  Skill Otter can&apos;t work without your data, so taking back your consent closes your account and removes
                  your profile and resumes. This can&apos;t be undone, so download your data first.
                </p>
                {!privacyApiReady && (
                  <p>
                    Email <ContactEmail /> from the address on your account. We will do it within 30 days.
                  </p>
                )}
              </Setting>

              <Setting title="Other requests and complaints">
                <p>
                  Email <ContactEmail /> to ask who we shared your data with, to have something else corrected or
                  erased, or to name someone who can use these rights for you if you can&apos;t.
                </p>
                <p>
                  You can also write there to complain to our Grievance Officer
                  {legal.grievanceOfficer && `, ${legal.grievanceOfficer}`}. If we don&apos;t solve it, you can complain
                  to the{" "}
                  <a className={linkClass} href={boardUrl} target="_blank" rel="noreferrer">
                    Data Protection Board of India
                  </a>
                  .
                </p>
                <p>
                  Read our{" "}
                  <Link className={linkClass} href="/privacy">
                    Privacy Policy
                  </Link>{" "}
                  and{" "}
                  <Link className={linkClass} href="/terms">
                    Terms of Use
                  </Link>
                  .
                </p>
              </Setting>
            </>
          )}
        </div>
      </div>
    </>
  )
}
