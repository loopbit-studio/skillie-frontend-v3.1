import type { Metadata } from "next"
import Link from "next/link"
import { CheckmarkBadge01Icon, File01Icon, Tick02Icon, UserIcon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import { Faq, StatusBoard } from "@/components/landing-1/page"
import { Cta, Eyebrow, Icon } from "@/components/landing-v2/page"
import s from "@/components/landing-v2/v2.module.css"
import { upcoming } from "@/components/site/features"
import { FeatureCard, PageHero, SitePage } from "@/components/site/parts"
import p from "@/components/site/site.module.css"

export const metadata: Metadata = {
  title: "What's live · Skill Otter",
  description: "What you can use on Skill Otter today, what we're building now and what comes later.",
  alternates: { canonical: "/whats-live" },
}

// Only what works today. Check the app before adding to this list.
const live = [
  {
    name: "Your account",
    icon: CheckmarkBadge01Icon,
    items: ["Sign up with email or Google", "Confirm your email with one link", "Free, with no card needed"],
  },
  {
    name: "Your profile",
    icon: UserIcon,
    items: ["Work, education, projects and skills", "Fill it in once, start every resume from it", "Change it whenever you like"],
  },
  {
    name: "Resume Studio",
    icon: File01Icon,
    items: ["Two templates, with your own colours", "A live preview that saves as you type", "Up to 3 resumes, ready to save as PDF"],
  },
]

const questions = [
  { q: "When will the other features be ready?", a: "We don't give dates, because we'd rather not break a promise. This page shows what's being built now and what comes after." },
  { q: "Do I have to sign up again for new features?", a: "No. You keep the same account and profile, and new features appear there when they're ready." },
  { q: "Will the new features cost money?", a: "Core learning stays free: roadmaps, resources and basic tests. A Premium plan will add extras later." },
]

export default function WhatsLivePage() {
  return (
    <SitePage current="/whats-live">
      <PageHero
        label="What's live"
        title="Ready today."
        hook="And what's next."
        lead={<p>An honest list of what you can use right now, what we&apos;re building, and what comes later.</p>}
        actions={
          <>
            <Link href="/signup" className={s.btn}>
              Start free
            </Link>
            <a href="#next" className={s.btnGhost}>
              See what&apos;s next
            </a>
          </>
        }
      />

      <section className={s.section}>
        <div className={s.wrap}>
          <div className={cn(s.head, s.reveal)}>
            <div>
              <Eyebrow>Live now</Eyebrow>
              <h2 className={s.h2}>
                Use it <mark className={s.markLime}>today.</mark>
              </h2>
            </div>
            <p className={s.lead}>All of this works now, and it&apos;s free.</p>
          </div>
          <ul className={p.grid3}>
            {live.map((item) => (
              <li key={item.name} className={cn(p.card, s.reveal)}>
                <span className={cn(s.answerIcon, s.bg_lime)}>
                  <Icon icon={item.icon} size={22} />
                </span>
                <h3>{item.name}</h3>
                <ul className={s.ticks}>
                  {item.items.map((line) => (
                    <li key={line}>
                      <Icon icon={Tick02Icon} size={16} />
                      {line}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="next" className={s.section}>
        <div className={s.wrap}>
          <div className={cn(s.head, s.reveal)}>
            <div>
              <Eyebrow>The whole list</Eyebrow>
              <h2 className={s.h2}>
                Now, next <mark className={s.markLime}>and later.</mark>
              </h2>
            </div>
            <p className={s.lead}>Things can move or change as we learn what helps people most.</p>
          </div>
          <StatusBoard />
        </div>
      </section>

      <section className={s.section}>
        <div className={s.wrap}>
          <div className={cn(s.head, s.reveal)}>
            <div>
              <Eyebrow>Coming soon</Eyebrow>
              <h2 className={s.h2}>
                Take a look <mark className={s.markLime}>ahead.</mark>
              </h2>
            </div>
            <p className={s.lead}>Every feature on the way has its own page, with a sample of how it could look.</p>
          </div>
          <ul className={p.grid3}>
            {upcoming.map((feature) => (
              <FeatureCard key={feature.slug} feature={feature} />
            ))}
          </ul>
        </div>
      </section>

      <Faq items={questions} />
      <Cta />
    </SitePage>
  )
}
