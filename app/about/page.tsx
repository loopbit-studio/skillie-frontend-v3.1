import type { Metadata } from "next"
import Link from "next/link"

import { cn } from "@/lib/utils"
import { Chain, NotThis } from "@/components/landing-1/page"
import { Cta, Eyebrow, Problem, Who } from "@/components/landing-v2/page"
import s from "@/components/landing-v2/v2.module.css"
import { MoreLink } from "@/components/site/more-link"
import { PageHero, SitePage } from "@/components/site/parts"
import p from "@/components/site/site.module.css"

export const metadata: Metadata = {
  title: "About us · Skill Otter",
  description:
    "Skill Otter helps you get ready for the job you want: what to learn, in what order, how to prove it and how to show it.",
  alternates: { canonical: "/about" },
}

// Product principles from docs/product-blueprint.md §2.3.
const beliefs = [
  { title: "The job comes first", body: "We start from the job you want. If something doesn't help you get there, it isn't on your plan." },
  { title: "Proof beats claims", body: "A skill you tested or used in a project counts for more than one you typed into a form. We always show which is which." },
  { title: "A guide, not a rulebook", body: "Your plan gives you an order to follow. You set the pace, and you can change it." },
  { title: "Learning stays free", body: "You can make real progress without paying. Premium adds extras, not shortcuts." },
  { title: "No paying to win", body: "XP, ranks and scores come from learning. Nobody can pay for a better one." },
  { title: "Your work is yours", body: "You decide who sees your profile and projects, and you can take them with you." },
]

export default function AboutPage() {
  return (
    <SitePage current="/about">
      <PageHero
        label="About us"
        title="One place to get"
        hook="job-ready."
        lead={
          <p>
            Skill Otter is a career-prep platform. You pick the job you want. We show you the skills it needs, help you
            learn them in the right order, and turn your work into proof you can show.
          </p>
        }
        actions={
          <>
            <Link href="/signup" className={s.btn}>
              Start free
            </Link>
            <Link href="/how-it-works" className={s.btnGhost}>
              See how it works
            </Link>
          </>
        }
      />

      <Problem />

      <section id="what" className={s.section}>
        <div className={s.wrap}>
          <div className={cn(s.head, s.reveal)}>
            <div>
              <Eyebrow>What it is</Eyebrow>
              <h2 className={s.h2}>
                From <mark className={s.markYellow}>“I want this job”</mark> to “I&apos;m ready for it”.
              </h2>
            </div>
            <p className={s.lead}>
              Today that takes YouTube, a few course sites, a resume template, a test app and a lot of guessing. We
              connect all of it to one goal.
            </p>
          </div>
          <Chain />
          <NotThis />
        </div>
      </section>

      <section className={s.section}>
        <div className={s.wrap}>
          <div className={cn(s.head, s.reveal)}>
            <div>
              <Eyebrow>What we believe</Eyebrow>
              <h2 className={s.h2}>
                Six things we <mark className={s.markLime}>stand by.</mark>
              </h2>
            </div>
            <p className={s.lead}>They decide what we build, and what we leave out.</p>
          </div>
          <ol className={p.grid3}>
            {beliefs.map((belief, index) => (
              <li key={belief.title} className={cn(p.card, s.reveal)}>
                <span className={p.number}>{String(index + 1).padStart(2, "0")}</span>
                <h3>{belief.title}</h3>
                <p>{belief.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Who />

      <section className={p.tight}>
        <div className={s.wrap}>
          <div className={cn(p.today, s.reveal)}>
            <h2>We&apos;re still early, and we say so.</h2>
            <div>
              <p>
                Accounts, profiles and Resume Studio work today. Roadmaps, tests and the rest are being built, and we
                keep a public list of what&apos;s ready.
              </p>
              <MoreLink href="/whats-live">See what&apos;s live</MoreLink>
            </div>
          </div>
        </div>
      </section>

      <Cta />
    </SitePage>
  )
}
