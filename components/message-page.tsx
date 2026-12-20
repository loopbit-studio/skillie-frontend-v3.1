import type { ReactNode } from "react"
import Link from "next/link"

import { cn } from "@/lib/utils"
import x from "@/components/landing-1/l1.module.css"
import { loud } from "@/components/landing-v2/fonts"
import s from "@/components/landing-v2/v2.module.css"
import { Logo } from "@/components/logo"

import m from "./message-page.module.css"

/** A full page with one message, in the home page's style: "not found" and "something went wrong". */
export function MessagePage({ title, actions, children }: { title: string; actions: ReactNode; children: ReactNode }) {
  return (
    <div className={cn(s.page, x.indigo, loud.variable, m.page)}>
      <Link href="/" className={m.logo} aria-label="Skill Otter home">
        <Logo />
      </Link>
      <main className={m.card}>
        <h1>{title}</h1>
        {children}
        <div className={m.actions}>{actions}</div>
      </main>
    </div>
  )
}

export const primaryAction = s.btn
export const secondaryAction = s.btnGhost
