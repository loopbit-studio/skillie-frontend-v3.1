import type { Metadata } from "next"
import Link from "next/link"
import { Cancel01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import { Faq } from "@/components/landing-1/page"
import { PREMIUM_PRICE } from "@/components/landing-v2/data"
import { Cta, Eyebrow, Icon, Plans, Soon } from "@/components/landing-v2/page"
import s from "@/components/landing-v2/v2.module.css"
import { PageHero, SitePage } from "@/components/site/parts"
import p from "@/components/site/site.module.css"

export const metadata: Metadata = {
  title: "Pricing · Skill Otter",
  description: "Core learning on Skill Otter is free. Premium will add extras later, never a better score or rank.",
  alternates: { canonical: "/pricing" },
}

// `true` is a tick. Keep it in step with `freeItems` and `premiumItems` in
// components/landing-v2/page.tsx and the limits in the backend's plans.ts.
const rows: { name: string; live?: boolean; free: string | true; premium: string | true }[] = [
  { name: "Account and profile", live: true, free: true, premium: true },
  { name: "Resume Studio", live: true, free: "Up to 3 resumes", premium: "More resumes and tools" },
  { name: "Career explorer and goals", free: true, premium: true },
  { name: "Skill gap and roadmaps", free: true, premium: true },
  { name: "Resource library", free: true, premium: true },
  { name: "Tests", free: "Basic tests", premium: "Bigger test library" },
  { name: "Progress reports", free: "Basic", premium: "Detailed" },
  { name: "XP, streaks and earned coins", free: true, premium: true },
]

const never = [
  { title: "Extra XP", body: "XP comes from learning. No plan includes a head start." },
  { title: "A higher rank", body: "Leaderboards and battles work the same for everyone." },
  { title: "A better score", body: "Tests are marked the same way on every plan." },
]

const questions = [
  { q: "Do I need a card to sign up?", a: "No. There's nothing to pay for today, so we don't ask for one." },
  { q: "When can I get Premium?", a: "It isn't for sale yet, and there's no date. We'll open it once there's enough in it to be worth paying for." },
  { q: "Is the Premium price final?", a: `No. ${PREMIUM_PRICE} a month is what we plan to charge. It may change before Premium opens, and you'll see the price before you pay anything.` },
  { q: "Will free features become paid?", a: "Core learning stays free: your profile, Resume Studio, roadmaps, resources and basic tests." },
  { q: "Are the courses free too?", a: "Some are and some aren't. The resources we point you to are made by others, and paid ones will be clearly marked. You pay those sites, not us." },
]

function Cell({ value }: { value: string | true }) {
  if (value !== true) return value
  return (
    <>
      <Icon icon={Tick02Icon} size={20} />
      <span className={s.srOnly}>Included</span>
    </>
  )
}

export default function PricingPage() {
  return (
    <SitePage current="/pricing">
      <PageHero
        label="Pricing"
        title="Core learning is"
        hook="free. Forever."
        lead={
          <p>Start without paying, and stay without paying. Premium will add extras for people who want to go deeper.</p>
        }
      />

      <section className={p.tight} aria-label="Plans">
        <div className={s.wrap}>
          <Plans />
        </div>
      </section>

      <section className={s.section}>
        <div className={s.wrap}>
          <div className={cn(s.head, s.reveal)}>
            <div>
              <Eyebrow>Compare</Eyebrow>
              <h2 className={s.h2}>
                What&apos;s in <mark className={s.markLime}>each plan.</mark>
              </h2>
            </div>
            <p className={s.lead}>
              Not everything here is ready yet. The label next to each name tells you.{" "}
              <Link href="/whats-live" className={p.textLink}>
                See what&apos;s live
              </Link>
            </p>
          </div>
          <table className={p.table}>
            <thead>
              <tr>
                <th scope="col">Feature</th>
                <th scope="col">Free</th>
                <th scope="col">Premium</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.name}>
                  <th scope="row">
                    {row.name} {row.live ? <span className={s.live}>Live</span> : <Soon />}
                  </th>
                  <td>
                    <Cell value={row.free} />
                  </td>
                  <td>
                    <Cell value={row.premium} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={p.tableNote}>Premium isn&apos;t for sale yet. What&apos;s in it may change before it opens.</p>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.wrap}>
          <div className={cn(s.head, s.reveal)}>
            <div>
              <Eyebrow>Fair play</Eyebrow>
              <h2 className={s.h2}>
                What money <mark className={s.markLime}>can&apos;t buy.</mark>
              </h2>
            </div>
            <p className={s.lead}>Premium gives you more to learn with. It never puts you ahead of someone on Free.</p>
          </div>
          <ul className={p.grid3}>
            {never.map((item) => (
              <li key={item.title} className={cn(p.card, s.reveal)}>
                <span className={cn(s.answerIcon, s.bg_pink)}>
                  <Icon icon={Cancel01Icon} size={22} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Faq items={questions} />
      <Cta />
    </SitePage>
  )
}
