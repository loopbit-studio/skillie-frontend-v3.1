import type { ReactNode } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { cn } from "@/lib/utils"
import { aishaClaims, aishaReceipts, aishaStages } from "@/components/landing-1/page"
import { Icon } from "@/components/landing-v2/page"
import { Planner } from "@/components/landing-v2/planner"
import { Receipts } from "@/components/landing-v2/receipts"
import s from "@/components/landing-v2/v2.module.css"
import { getFeature, upcoming } from "@/components/site/features"
import { FeatureCard, PageHero, PreviewCard, SitePage } from "@/components/site/parts"
import p from "@/components/site/site.module.css"

/** "Coming soon" pages, one for each feature in components/site/features.ts. */
export function generateStaticParams() {
  return upcoming.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/features/[slug]">): Promise<Metadata> {
  const feature = getFeature((await params).slug)
  if (!feature) return { title: "Page not found · Skill Otter" }
  return {
    title: `${feature.name} (coming soon) · Skill Otter`,
    description: feature.lead,
    alternates: { canonical: `/features/${feature.slug}` },
  }
}

export default async function FeaturePage({ params }: PageProps<"/features/[slug]">) {
  const feature = getFeature((await params).slug)
  if (!feature) notFound()
  const next = feature.stage === "next"

  return (
    <SitePage current="/features">
      <PageHero
        label={
          <>
            <Icon icon={feature.icon} size={18} /> {feature.pillar} · Coming soon
          </>
        }
        title={feature.name}
        hook={feature.hook}
        lead={<p>{feature.lead}</p>}
        actions={
          <>
            <Link href="/signup" className={s.btn}>
              Start free today
            </Link>
            <Link href="/features" className={s.btnGhost}>
              All features
            </Link>
          </>
        }
        aside={<Picture slug={feature.slug} card={<PreviewCard preview={feature.preview} />} />}
      />

      <section className={p.tight}>
        <div className={s.wrap}>
          <h2 className={p.subhead}>What you&apos;ll be able to do</h2>
          <ul className={p.grid2}>
            {feature.points.map((point, index) => (
              <li key={point.title} className={cn(p.card, s.reveal)}>
                <span className={p.number}>{String(index + 1).padStart(2, "0")}</span>
                <h3>{point.title}</h3>
                <p>{point.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={p.tight}>
        <div className={s.wrap}>
          <div className={cn(p.today, s.reveal)}>
            <div>
              <h2>{next ? "We're working on it." : "This comes a little later."}</h2>
              <p>
                {next
                  ? "It isn't ready to use yet, and we won't give you a date we can't keep."
                  : "It's on our list, after the features we're working on now. There's no date yet."}{" "}
                Details may change before it&apos;s ready.
              </p>
            </div>
            <div>
              <p>
                <b>Start today:</b> create your profile and build a resume. Both are free, and your profile will be
                there when this opens.
              </p>
              <div className={p.actions}>
                <Link href="/signup" className={s.btnDark}>
                  Create my profile
                </Link>
                <Link href="/whats-live" className={s.btnGhost}>
                  See what&apos;s live
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={p.tight}>
        <div className={s.wrap}>
          <h2 className={p.subhead}>Goes well with</h2>
          <ul className={p.grid3}>
            {feature.related.map((slug) => {
              const related = getFeature(slug)
              return related && <FeatureCard key={slug} feature={related} />
            })}
          </ul>
        </div>
      </section>
    </SitePage>
  )
}

/** Two features already have an interactive sample on the home page; the others get a card. */
function Picture({ slug, card }: { slug: string; card: ReactNode }) {
  if (slug === "roadmaps") {
    return (
      <Planner
        label="Aisha's roadmap · Frontend developer"
        title="Her week"
        stages={aishaStages}
        totalHours={48}
        dayNote="Wednesday is off: she marked it for exam prep."
      />
    )
  }
  if (slug === "skill-passport") {
    return <Receipts title="Aisha's Skill Passport" claims={aishaClaims} receipts={aishaReceipts} />
  }
  return card
}
