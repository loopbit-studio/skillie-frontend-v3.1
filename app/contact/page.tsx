import type { Metadata } from "next"
import Link from "next/link"

import { legal } from "@/lib/legal"
import { cn } from "@/lib/utils"
import s from "@/components/landing-v2/v2.module.css"
import { PageHero, SitePage } from "@/components/site/parts"
import p from "@/components/site/site.module.css"

export const metadata: Metadata = {
  title: "Contact · Skill Otter",
  description: "How to reach the people behind Skill Otter.",
  alternates: { canonical: "/contact" },
  robots: legal.email ? undefined : { index: false },
}

const answers = [
  { title: "What can I use today?", body: "Accounts, your profile and Resume Studio.", href: "/whats-live", link: "See what's live" },
  { title: "How does it work?", body: "Five steps, from picking a job to being ready for it.", href: "/how-it-works", link: "See the steps" },
  { title: "What does it cost?", body: "Core learning is free. Premium comes later.", href: "/pricing", link: "See pricing" },
]

/** "Coming soon" until the contact email is filled in (lib/legal.ts); then it shows the address. */
export default function ContactPage() {
  return (
    <SitePage current="/contact">
      <PageHero
        label="Contact"
        title={legal.email ? "Got a question?" : "Contact us"}
        hook={legal.email ? "Write to us." : "Coming soon."}
        lead={
          legal.email ? (
            <p>
              Questions, problems or ideas: email us at{" "}
              <a href={`mailto:${legal.email}`} className={p.textLink}>
                {legal.email}
              </a>
              .
            </p>
          ) : (
            <p>We&apos;re setting up a contact address. Until it&apos;s ready, these pages answer most questions.</p>
          )
        }
      />
      <section className={p.tight}>
        <div className={s.wrap}>
          <ul className={p.grid3}>
            {answers.map((item) => (
              <li key={item.href} className={cn(p.card, s.reveal)}>
                <h2 className={p.cardTitle}>{item.title}</h2>
                <p>{item.body}</p>
                <Link href={item.href} className={p.textLink}>
                  {item.link}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SitePage>
  )
}
