import type { ReactNode } from "react"
import Link from "next/link"

import { legal, legalReady, legalUpdated } from "@/lib/legal"
import { cn } from "@/lib/utils"
import { Footer, navItems } from "@/components/landing-1/footer"
import x from "@/components/landing-1/l1.module.css"
import { loud } from "@/components/landing-v2/fonts"
import { Nav } from "@/components/landing-v2/page"
import s from "@/components/landing-v2/v2.module.css"

import l from "./legal.module.css"

export type LegalSection = { id: string; title: string; body: ReactNode }

const missing: Record<keyof typeof legal, string> = {
  operator: "registered name",
  address: "postal address",
  email: "contact email",
  grievanceOfficer: "grievance officer's name",
  hosting: "hosting providers",
  hostingRegion: "where data is stored",
  courtsCity: "city",
}

/** A business detail from lib/legal.ts, or a marked gap while it's missing. */
export function Detail({ name }: { name: keyof typeof legal }) {
  const value = legal[name]
  if (!value) return <mark className={l.gap}>[Add {missing[name]}]</mark>
  if (name === "email") return <a href={`mailto:${value}`}>{value}</a>
  return value
}

/** Shared layout of /privacy and /terms: short version, contents list, numbered sections. */
export function LegalPage({
  title,
  intro,
  summary,
  sections,
  other,
}: {
  title: string
  intro: ReactNode
  summary: string[]
  sections: LegalSection[]
  other: { label: string; href: string }
}) {
  return (
    <div className={cn(s.page, x.indigo, loud.variable)}>
      <Nav items={navItems} home="/" />

      <main className={cn(s.wrap, l.main)}>
        {!legalReady && (
          <p className={l.draft} role="note">
            <b>Draft.</b> Some business details are missing. Add them to <code>lib/legal.ts</code>, and have a lawyer
            check this page before you publish it.
          </p>
        )}

        <header className={l.header}>
          <h1>{title}</h1>
          <p className={l.updated}>Last updated {legalUpdated}</p>
          <div className={l.intro}>{intro}</div>
        </header>

        <section className={l.summary} aria-labelledby="short-version">
          <h2 id="short-version">The short version</h2>
          <ul>
            {summary.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p>This box is a summary. The full text below is what applies.</p>
        </section>

        <div className={l.columns}>
          <nav className={l.contents} aria-label="On this page">
            <b>On this page</b>
            <ol>
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.title}</a>
                </li>
              ))}
            </ol>
          </nav>

          <div className={l.body}>
            {sections.map((section, index) => (
              <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
                <h2 id={`${section.id}-title`}>
                  <span>{index + 1}.</span> {section.title}
                </h2>
                {section.body}
              </section>
            ))}
            <p className={l.other}>
              Read next: <Link href={other.href}>{other.label}</Link>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
