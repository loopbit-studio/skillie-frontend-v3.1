import type { ReactNode } from "react"

import { DashboardHeader } from "@/components/dashboard-header"

/** A message in place of a dashboard page, with the sidebar still there. */
export function DashboardMessage({
  title,
  action,
  children,
}: {
  title: string
  action: ReactNode
  children: ReactNode
}) {
  return (
    <>
      <DashboardHeader title="Dashboard" />
      <div className="mx-auto w-full max-w-[1200px] px-4 pt-2 pb-10 md:px-6">
        <div className="flex flex-col items-center gap-4 rounded-[1.25rem] bg-card px-6 py-14 text-center ring-1 ring-border">
          <h1 className="font-heading text-xl font-semibold">{title}</h1>
          <p className="max-w-md text-sm text-muted-foreground">{children}</p>
          {action}
        </div>
      </div>
    </>
  )
}
