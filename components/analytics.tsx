"use client"

import { useEffect, useInsertionEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Script from "next/script"

import { reopenQuestion, saveChoice, useAnalyticsChoice } from "@/lib/analytics-consent"
import { showLegalLinks } from "@/lib/legal"

import c from "./analytics.module.css"

const GTM_ID = "GTM-PFC3F42R"
/** The Google Analytics property that the container above sends to. Change both together. */
const GA_ID = "G-PBFE5RR231"

// Pages with emails, passwords, resumes or one-time links in them. Google's tag can pick up
// addresses and form contents by itself, so it doesn't load or measure here.
// The privacy policy promises this: keep the two in step.
const privatePages = /^\/(dashboard|login|signup|forgot-password|reset-password)(\/|$)/

/** Google sets its cookies on the widest domain it can, so try every level. */
function deleteGoogleCookies() {
  const labels = location.hostname.split(".")
  const domains = ["", ...labels.map((_, i) => `; domain=.${labels.slice(i).join(".")}`)]
  for (const name of ["_ga", `_ga_${GA_ID.slice(2)}`]) {
    for (const domain of domains) document.cookie = `${name}=; max-age=0; path=/${domain}`
  }
}

/**
 * Google Analytics through Google Tag Manager: only on the public pages, and only after the
 * visitor accepts. While developing you see the question, but nothing is sent.
 */
export function Analytics() {
  const isPrivate = privatePages.test(usePathname())
  const { choice, reopened } = useAnalyticsChoice()
  const off = isPrivate || choice !== "yes"

  // The tag stays in the document after a move to a private page or a change of mind. This is
  // Google's own off switch, and it works at any time.
  useInsertionEffect(() => {
    Object.assign(window, { [`ga-disable-${GA_ID}`]: off })
  }, [off])

  useEffect(() => {
    if (choice === "no") deleteGoogleCookies()
  }, [choice])

  if (isPrivate || choice === undefined) return null

  return (
    <>
      {(choice === null || reopened) && <Question reopened={reopened} />}
      {!off && process.env.NODE_ENV === "production" && (
        <>
          <Script id="gtm-start">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
          </Script>
          <Script id="gtm" src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
        </>
      )}
    </>
  )
}

function Question({ reopened }: { reopened: boolean }) {
  const card = useRef<HTMLElement>(null)

  // Only when asked for: the first time, it must not pull people away from the page.
  useEffect(() => {
    if (reopened) card.current?.focus()
  }, [reopened])

  return (
    <section ref={card} tabIndex={-1} className={c.card} aria-labelledby="analytics-question">
      <h2 id="analytics-question">Can we count your visit?</h2>
      <p>
        Google Analytics cookies show us which pages people read. They stay off unless you accept, and you can change
        your mind under “Cookie settings” at the bottom of the page.
        {showLegalLinks && (
          <>
            {" "}
            <Link href="/privacy#cookies">Privacy Policy</Link>
          </>
        )}
      </p>
      {/* Same look for both: neither answer is pushed */}
      <div className={c.actions}>
        <button type="button" onClick={() => saveChoice("yes")}>
          Accept
        </button>
        <button type="button" onClick={() => saveChoice("no")}>
          No thanks
        </button>
      </div>
    </section>
  )
}

/** Opens the question again, so the answer can be changed. */
export function CookieSettings({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={(event) => reopenQuestion(event.currentTarget)}>
      Cookie settings
    </button>
  )
}
