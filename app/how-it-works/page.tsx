import type { Metadata } from "next"
import Link from "next/link"

import { cn } from "@/lib/utils"
import { AishaNote } from "@/components/landing-1/aisha"
import x from "@/components/landing-1/l1.module.css"
import { Faq, Readiness, steps } from "@/components/landing-1/page"
import { Cta, Soon } from "@/components/landing-v2/page"
import s from "@/components/landing-v2/v2.module.css"
import { featureHref, getFeature, type Preview } from "@/components/site/features"
import { PageHero, PreviewCard, SitePage } from "@/components/site/parts"
import p from "@/components/site/site.module.css"

export const metadata: Metadata = {
  title: "How it works · Skill Otter",
  description: "Five steps from picking a job to being ready for it: what you do, what Skill Otter does, and what you get.",
  alternates: { canonical: "/how-it-works" },
}

const resumePreview: Preview = {
  label: "Resume Studio",
  title: "Aisha Khan",
  rows: [
    { name: "Budget tracker app", note: "Projects · React", tag: "Added", color: "lime" },
    { name: "College fest website", note: "Projects · HTML and CSS", tag: "Added", color: "lime" },
    { name: "Copy for a React role", note: "Second version", tag: "Draft", color: "yellow" },
  ],
  foot: "Ready to download as a PDF.",
}

// What each step links to, in the same order as `steps` on the home page.
const extras: { id: string; slugs: string[]; live?: boolean }[] = [
  { id: "pick", slugs: ["career-explorer"] },
  { id: "gap", slugs: ["skill-gap"] },
  { id: "plan", slugs: ["roadmaps", "resource-library"] },
  { id: "prove", slugs: ["tests", "practice"] },
  { id: "present", slugs: ["skill-passport", "mock-interviews"], live: true },
]

const questions = [
  { q: "Do I need to know which job I want?", a: "No. You'll be able to look around careers, compare roles and save more than one. You can change your target later, and the skills you've proved stay with you." },
  { q: "How long does it take?", a: "It depends on the job, what you already know and how many hours you have each week. Your roadmap will show an estimate, and update it when your week changes." },
  { q: "What if I fall behind?", a: "The plan moves the dates and keeps the goal. Rest days are part of it." },
  { q: "Can I do all five steps today?", a: "Not yet. Today you can create your profile and build resumes in Resume Studio. The other steps are being built, and unlock for you as they ship." },
]

export default function HowItWorksPage() {
  return (
    <SitePage current="/how-it-works">
      <PageHero
        label="How it works"
        title="Five steps."
        hook="Zero guesswork."
        lead={<p>Here&apos;s what happens at each step: what you do, what Skill Otter does, and what you walk away with.</p>}
        actions={
          <nav className={p.jump} aria-label="Steps">
            {steps.map((step, index) => (
              <a key={step.title} href={`#${extras[index].id}`}>
                {index + 1}. {step.title}
              </a>
            ))}
          </nav>
        }
      />

      <div className={s.section}>
        <ol className={cn(s.wrap, p.steps)}>
          {steps.map((step, index) => {
            const extra = extras[index]
            const features = extra.slugs.flatMap((slug) => getFeature(slug) ?? [])
            return (
              <li key={step.title} id={extra.id} className={p.step}>
                <div className={s.reveal}>
                  <div className={p.stepTop}>
                    <span className={cn(p.stepNum, s[`bg_${step.color}`])}>{index + 1}</span>
                    {extra.live ? <span className={s.live}>Resume Studio is live</span> : <Soon>Coming soon</Soon>}
                  </div>
                  <h2>{step.title}</h2>
                  <dl className={p.who}>
                    <div>
                      <dt>You</dt>
                      <dd>{step.you}</dd>
                    </div>
                    <div>
                      <dt>Skill Otter</dt>
                      <dd>{step.skillie}</dd>
                    </div>
                    <div>
                      <dt>You get</dt>
                      <dd>{step.get}</dd>
                    </div>
                  </dl>
                  <p className={p.actions}>
                    {extra.live && (
                      <Link href="/signup" className={p.textLink}>
                        Try Resume Studio
                      </Link>
                    )}
                    {features.map((feature) => (
                      <Link key={feature.slug} href={featureHref(feature.slug)} className={p.textLink}>
                        {feature.name}
                      </Link>
                    ))}
                  </p>
                </div>
                <PreviewCard preview={extra.live ? resumePreview : features[0].preview} className={s.reveal} />
              </li>
            )
          })}
        </ol>
      </div>

      <Readiness
        note={
          <AishaNote step="A sample" className={x.aishaHead}>
            Aisha is our example student. She wants to be a frontend developer, and this is how her profile could look
            after 14 weeks.
          </AishaNote>
        }
      />

      <Faq items={questions} />
      <Cta />
    </SitePage>
  )
}
