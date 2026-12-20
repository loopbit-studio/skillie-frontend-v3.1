import type { Metadata } from "next"
import Link from "next/link"
import { File01Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import { pillars } from "@/components/landing-1/pillars-data"
import { Cta, Game, Icon, Soon } from "@/components/landing-v2/page"
import s from "@/components/landing-v2/v2.module.css"
import { getFeature } from "@/components/site/features"
import { FeatureCard, PageHero, SitePage } from "@/components/site/parts"
import p from "@/components/site/site.module.css"

export const metadata: Metadata = {
  title: "Features · Skill Otter",
  description:
    "Everything in Skill Otter: career explorer, roadmaps, practice, tests, Resume Studio and more. See what works today and what's coming.",
  alternates: { canonical: "/features" },
}

export default function FeaturesPage() {
  return (
    <SitePage current="/features">
      <PageHero
        label="Features"
        title="Six pillars."
        hook="One career."
        lead={
          <p>
            Everything in Skill Otter belongs to one of six parts. A feature marked <b>Live</b> works today. We&apos;re
            still working on the ones marked <b>Soon</b> or <b>Later</b>.
          </p>
        }
        actions={
          <nav className={p.jump} aria-label="Pillars">
            {pillars.map((pillar) => (
              <a key={pillar.id} href={`#${pillar.id}`}>
                <Icon icon={pillar.icon} size={18} /> {pillar.name}
              </a>
            ))}
          </nav>
        }
      />

      <div className={s.section}>
        <div className={cn(s.wrap, p.pillars)}>
          {pillars.map((pillar) => (
            <div key={pillar.id} id={pillar.id} className={p.pillar}>
              <div className={cn(p.pillarHead, s.reveal)}>
                <div>
                  <p className={p.pillarName}>
                    <span className={cn(s.answerIcon, s[`bg_${pillar.color}`])}>
                      <Icon icon={pillar.icon} size={22} />
                    </span>
                    {pillar.name}
                  </p>
                  <h2>{pillar.verb}</h2>
                  <p>{pillar.summary}</p>
                  {/* A single card sits beside the list instead of alone in a row of three. */}
                  {pillar.pages.length === 1 && (
                    <ul className={p.onlyCard}>
                      <PageCards slugs={pillar.pages} />
                    </ul>
                  )}
                </div>
                <ul className={p.list}>
                  {pillar.features.map((feature) => (
                    <li key={feature.name}>
                      <span>{feature.name}</span>
                      {feature.live ? <span className={s.live}>Live</span> : <Soon />}
                    </li>
                  ))}
                </ul>
              </div>
              {pillar.pages.length > 1 && (
                <ul className={p.grid3}>
                  {pillar.id === "prepare" && (
                    <li className={cn(p.featureCard, s.reveal)}>
                      <span className={cn(s.answerIcon, s.bg_yellow)}>
                        <Icon icon={File01Icon} size={22} />
                      </span>
                      <h3>
                        <Link href="/signup">Resume Studio</Link>
                      </h3>
                      <p>Pick a template, see it as you type and download a PDF.</p>
                      <span className={s.live}>Live</span>
                    </li>
                  )}
                  <PageCards slugs={pillar.pages} />
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      <Game />
      <Cta />
    </SitePage>
  )
}

function PageCards({ slugs }: { slugs: string[] }) {
  return slugs.map((slug) => {
    const feature = getFeature(slug)
    return feature && <FeatureCard key={slug} feature={feature} />
  })
}
