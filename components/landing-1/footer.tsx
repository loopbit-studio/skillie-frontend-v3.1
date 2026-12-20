import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowUp01Icon } from "@hugeicons/core-free-icons"

import { legal, showLegalLinks } from "@/lib/legal"
import { CookieSettings } from "@/components/analytics"
import { Logo } from "@/components/logo"
import type { NavLink } from "@/components/landing-v2/page"
import s from "@/components/landing-v2/v2.module.css"

import x from "./l1.module.css"

/* The menu and footer of the home page and every other public page. */

export const navItems: NavLink[] = [
  { label: "About us", href: "/about" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Features", href: "/features" },
  { label: "What's live", href: "/whats-live" },
  { label: "Pricing", href: "/pricing" },
]

/* Footer: the "Wordmark" version from /refernace/footer (components/landing/sections/footer,
   FooterWordmark) in this page's design system: brand and link columns, a bottom row,
   then "Skill Otter" set so large the bottom edge cuts it off. */

const footerCols: { title: string; links: { label: string; href?: string; soon?: boolean }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Resume Studio", href: "/signup" },
      { label: "Career explorer", href: "/features/career-explorer", soon: true },
      { label: "Roadmaps", href: "/features/roadmaps", soon: true },
      { label: "Resource library", href: "/features/resource-library", soon: true },
      { label: "Practice", href: "/features/practice", soon: true },
      { label: "Tests", href: "/features/tests", soon: true },
      { label: "All features", href: "/features" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Clans", href: "/features/clans", soon: true },
      { label: "Skill Battles", href: "/features/skill-battles", soon: true },
      { label: "Leaderboards", href: "/features/leaderboards", soon: true },
      { label: "Events", href: "/features/events", soon: true },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "What's live", href: "/whats-live" },
      { label: "Pricing", href: "/pricing" },
      { label: "Contact", href: "/contact", soon: !legal.email },
      { label: "Privacy", href: showLegalLinks ? "/privacy" : undefined },
      { label: "Terms", href: showLegalLinks ? "/terms" : undefined },
    ],
  },
]

const footerTopics = ["Skill gaps", "Roadmaps", "Practice", "Tests", "Resume Studio", "Skill Passport", "Mock interviews"]

export function Footer() {
  return (
    <footer className={x.footer}>
      <div className={s.wrap}>
        <div className={x.footerGrid}>
          <div className={x.footerBrand}>
            <Link href="/" className={x.footerLogo} aria-label="Skill Otter home">
              <Logo onDark />
            </Link>
            <p className={x.footerStatement}>Learn the right skills. Prove you&apos;re ready. Take your next step.</p>
            <p className={x.footerTopics}>{footerTopics.join(" / ")}</p>
          </div>
          <div className={x.footerCols}>
            {footerCols.map((col) => (
              <nav key={col.title} aria-label={col.title} className={x.footerCol}>
                <h3>{col.title}</h3>
                <ul>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.href ? (
                        <Link href={link.href} className={link.soon ? x.footerSoon : undefined}>
                          {link.label}
                          {link.soon && <small>Soon</small>}
                        </Link>
                      ) : (
                        <span className={x.footerSoon}>
                          {link.label}
                          <small>Soon</small>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <p className={x.footerWord} aria-hidden="true">
          Skill Otter
        </p>

        <div className={x.footerBottom}>
          <span className={x.footerNote}>
            © 2026 Skill Otter
            <CookieSettings className={x.footerCookies} />
          </span>
          <a href="#" className={x.toTop}>
            Back to top <HugeiconsIcon icon={ArrowUp01Icon} size={16} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
