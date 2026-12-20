import Link from "next/link"

import { DashboardMessage } from "@/components/dashboard-message"
import { buttonVariants } from "@/components/ui/button"

export default function DashboardNotFound() {
  return (
    <DashboardMessage
      title="We can't find that"
      action={
        <Link href="/dashboard" className={buttonVariants()}>
          Back to my resumes
        </Link>
      }
    >
      The resume may have been deleted, or the link may be wrong.
    </DashboardMessage>
  )
}
