import type { ReactNode } from "react"
import Link from "next/link"

import { cn } from "@/lib/utils"
import { Footer, navItems } from "@/components/landing-1/footer"
import x from "@/components/landing-1/l1.module.css"
import { Motion } from "@/components/landing-1/motion"
import { loud } from "@/components/landing-v2/fonts"
import { Icon, Nav, Soon } from "@/components/landing-v2/page"
import s from "@/components/landing-v2/v2.module.css"

import { featureHref, type Preview, type UpcomingFeature } from "./features"
import p from "./site.module.css"

/* Pieces shared by the pages behind the menu (/about, /how-it-works, /features, /whats-live,
   /pricing, /contact) and the "coming soon" pages. Same design as the home page. */

/** Page frame: menu, content, footer. `current` is the menu link to mark as open. */
export function SitePage({ current, children }: { current?: string; children: ReactNode }) {
  return (
    <div className={cn(s.page, s.unified, x.indigo, loud.variable)}>
      <Motion />
      <Nav items={navItems} home="/" current={current} />
      <main>{children}</main>
      <Footer />
    </div>
  )
}

export function PageHero({
  label,
  title,
  hook,
  lead,
  actions,
  aside,
}: {
  label: ReactNode
  title: string
  /** Second line, highlighted. */
  hook: string
  lead: ReactNode
  actions?: ReactNode
  aside?: ReactNode
}) {
  return (
    <section className={p.hero}>
      <div className={cn(s.wrap, aside ? p.heroGrid : undefined)}>
        <div>
          <p className={p.label}>{label}</p>
          <h1 className={cn(p.title, aside ? p.titleSmall : undefined)}>
            <span>{title}</span> <mark>{hook}</mark>
          </h1>
          <div className={p.lead}>{lead}</div>
          {actions && <div className={p.actions}>{actions}</div>}
        </div>
        {aside && <div className={p.aside}>{aside}</div>}
      </div>
    </section>
  )
}

/** A small picture of a feature, made of sample content. */
export function PreviewCard({ preview, className }: { preview: Preview; className?: string }) {
  return (
    <figure className={cn(p.preview, className)} aria-label={`Sample: ${preview.label}`}>
      <div className={p.previewTop}>
        <div>
          <small className={s.monoLabel}>{preview.label}</small>
          <b>{preview.title}</b>
        </div>
        <span className={s.sample}>Sample</span>
      </div>
      <ul>
        {preview.rows.map((row) => (
          <li key={row.name}>
            <span>
              <b>{row.name}</b>
              <small>{row.note}</small>
            </span>
            <em className={s[`bg_${row.color}`]}>{row.tag}</em>
          </li>
        ))}
      </ul>
      <figcaption>{preview.foot}</figcaption>
    </figure>
  )
}

/** Card that links to a feature's "coming soon" page. */
export function FeatureCard({ feature }: { feature: UpcomingFeature }) {
  return (
    <li className={cn(p.featureCard, s.reveal)}>
      <span className={cn(s.answerIcon, s[`bg_${feature.color}`])}>
        <Icon icon={feature.icon} size={22} />
      </span>
      <h3>
        <Link href={featureHref(feature.slug)}>{feature.name}</Link>
      </h3>
      <p>{feature.short}</p>
      <Soon>{feature.stage === "next" ? "Soon" : "Later"}</Soon>
    </li>
  )
}
