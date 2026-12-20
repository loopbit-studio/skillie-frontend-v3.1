import type { Metadata } from "next"
import Link from "next/link"

import { legalReady } from "@/lib/legal"
import { Detail, LegalPage, type LegalSection } from "@/components/legal/legal-page"

export const metadata: Metadata = {
  title: "Terms of Use · Skill Otter",
  description: "The rules for using Skill Otter: your account, your content, what we promise and what we don't.",
  robots: legalReady ? undefined : { index: false },
}

// Written for what is live today: accounts, profile and Resume Studio. Payments, coins,
// clans, tests and community features each need their own terms before they ship.
const sections: LegalSection[] = [
  {
    id: "agreement",
    title: "Agreeing to these terms",
    body: (
      <>
        <p>
          Skill Otter is run by <Detail name="operator" />, <Detail name="address" /> (“we”, “us”). These terms are an
          agreement between you and us. By creating an account or using Skill Otter, you accept them. If you don&apos;t
          agree, please don&apos;t use Skill Otter.
        </p>
        <p>
          Our <Link href="/privacy">Privacy Policy</Link> explains how we handle your personal data. We ask for your
          consent to that separately when you sign up. Accepting these terms doesn&apos;t give it.
        </p>
      </>
    ),
  },
  {
    id: "who-can-use",
    title: "Who can use Skill Otter",
    body: <p>You must be at least 18 years old and legally able to enter into a contract.</p>,
  },
  {
    id: "your-account",
    title: "Your account",
    body: (
      <ul>
        <li>Give your real name and an email address you can open, and keep them up to date.</li>
        <li>Keep your password private, and don&apos;t share your account. You are responsible for what happens in it.</li>
        <li>Tell us quickly if you think someone else has used your account.</li>
        <li>
          You can stop using Skill Otter at any time. To delete your account, go to{" "}
          <Link href="/dashboard/settings">Settings</Link> or email <Detail name="email" />.
        </li>
      </ul>
    ),
  },
  {
    id: "the-service",
    title: "What Skill Otter does, and doesn't do",
    body: (
      <>
        <p>
          Today you can create a profile, and build, edit and export resumes. Other features shown on our website are
          marked “Soon” or “Coming soon”. We plan to build them, but they may change, arrive later or not arrive at
          all. Please don&apos;t sign up only for something that isn&apos;t live yet.
        </p>
        <ul>
          <li>
            <strong>We don&apos;t promise you a job.</strong> Skill Otter can help you prepare, but we can&apos;t guarantee
            interviews, offers, a salary or a placement.
          </li>
          <li>We are not an employer, recruiter or placement agency.</li>
          <li>Career information on Skill Otter is general guidance. Check anything important before you rely on it.</li>
          <li>Examples on our website, such as Aisha and her resume, are made up to show how Skill Otter works.</li>
        </ul>
      </>
    ),
  },
  {
    id: "your-content",
    title: "Your content",
    body: (
      <>
        <p>
          <strong>Your profile and resumes belong to you.</strong> You allow us to store, copy, format and display them
          only as needed to run Skill Otter for you. That permission ends when the content is deleted, apart from backup
          copies, which are cleared on their normal schedule, and anything the law makes us keep.
        </p>
        <p>You are responsible for what you add. Please make sure that:</p>
        <ul>
          <li>it is true: don&apos;t invent jobs, degrees, projects or scores;</li>
          <li>you have the right to use it, including photos and other people&apos;s work;</li>
          <li>you don&apos;t include someone else&apos;s personal details without their permission.</li>
        </ul>
        <p>
          Check your resume before you send it, and export a copy of anything important. You can&apos;t get a
          resume back once 30 days have passed since you deleted it.
        </p>
      </>
    ),
  },
  {
    id: "fair-use",
    title: "Using Skill Otter fairly",
    body: (
      <>
        <p>Don&apos;t:</p>
        <ul>
          <li>break the law, or pretend to be someone else;</li>
          <li>upload anything harmful, hateful or obscene, or that belongs to someone else;</li>
          <li>try to get into other people&apos;s accounts or parts of Skill Otter you aren&apos;t allowed to use;</li>
          <li>upload malware, overload our systems, or get around limits such as the number of free resumes;</li>
          <li>copy, scrape or resell Skill Otter, or use bots on it, without our written permission.</li>
        </ul>
        <p>
          If you find a security problem, please tell us at <Detail name="email" /> before telling anyone else.
        </p>
      </>
    ),
  },
  {
    id: "plans",
    title: "Free and paid plans",
    body: (
      <>
        <p>Skill Otter is free to use today, with up to 3 resumes per account. Nothing is on sale yet.</p>
        <p>
          We plan to offer an optional Premium plan. Any price shown before it launches is our current plan and may
          change. Before you pay for anything, we will show you the full price with taxes, how it renews, and how
          cancelling and refunds work. We will never charge you without your agreement.
        </p>
      </>
    ),
  },
  {
    id: "our-content",
    title: "Our content",
    body: (
      <p>
        Skill Otter&apos;s name, logo, design, templates, text and software belong to us or to people who let us use them.
        You may use our templates for your own resumes, and send those resumes to anyone. You may not copy or sell the
        templates themselves. If you send us ideas or feedback, we may use them without paying you.
      </p>
    ),
  },
  {
    id: "other-services",
    title: "Other websites and services",
    body: (
      <p>
        Skill Otter works with other services, such as Google sign-in, and may link to other websites. We don&apos;t
        control them and aren&apos;t responsible for them. Their own terms apply.
      </p>
    ),
  },
  {
    id: "changes-to-skill-otter",
    title: "Changes and interruptions",
    body: (
      <p>
        We are still building Skill Otter, so features may change or stop, and it may sometimes be unavailable. If we close
        Skill Otter or remove something you rely on, we will try to give you at least 30 days&apos; notice so you can export
        your resumes.
      </p>
    ),
  },
  {
    id: "suspension",
    title: "If you break these terms",
    body: (
      <p>
        We may remove content, or suspend or close your account, if you seriously or repeatedly break these terms, if
        the law requires it, or to protect other people. Unless it is urgent or the law stops us, we will tell you why
        first and give you a chance to respond. You can challenge our decision by writing to our Grievance Officer.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Our responsibility to you",
    body: (
      <>
        <p>
          We run Skill Otter with reasonable care, but we provide it “as is”. We don&apos;t promise that it will always be
          available or free of mistakes, or that it will suit every need.
        </p>
        <p>As far as the law allows:</p>
        <ul>
          <li>
            we are not responsible for decisions made by employers, for lost job opportunities or income, or for losses
            we could not reasonably have expected;
          </li>
          <li>
            the most we will have to pay you for all claims is what you paid us in the 12 months before the claim, or
            ₹1,000, whichever is more.
          </li>
        </ul>
        <p>
          Nothing in these terms limits our responsibility for fraud, for death or injury caused by negligence, or for
          our duties under data protection law. They also don&apos;t limit any consumer rights that the law
          doesn&apos;t allow us to limit.
        </p>
      </>
    ),
  },
  {
    id: "law",
    title: "Law and disputes",
    body: (
      <p>
        These terms follow the laws of India. Please contact us first so we can try to sort things out. If we
        can&apos;t, the courts in <Detail name="courtsCity" /> will decide, except where consumer law lets you bring a
        case somewhere else.
      </p>
    ),
  },
  {
    id: "changes-to-terms",
    title: "Changes to these terms",
    body: (
      <p>
        We may update these terms as Skill Otter grows. If a change matters, we will email you at least 14 days before it
        applies. If you don&apos;t agree, you can stop using Skill Otter and delete your account. If one part of
        these terms turns out not to be valid, the rest still applies.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact and complaints",
    body: (
      <p>
        Our Grievance Officer is <Detail name="grievanceOfficer" />. Email <Detail name="email" /> or write to{" "}
        <Detail name="address" />. We will confirm we received your complaint within 24 hours and aim to resolve it
        within 15 days.
      </p>
    ),
  },
]

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      intro={<p>These are the rules for using Skill Otter. We have kept them as short and plain as we can.</p>}
      summary={[
        "You must be 18 or over.",
        "Your resumes belong to you. Keep what you put in them true.",
        "Skill Otter helps you prepare. It doesn't guarantee a job.",
        "It's free today. We'll never charge you without your agreement.",
      ]}
      sections={sections}
      other={{ label: "Privacy Policy", href: "/privacy" }}
    />
  )
}
