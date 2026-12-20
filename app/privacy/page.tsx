import type { Metadata } from "next"
import Link from "next/link"

import { boardUrl, legalReady, privacyApiReady } from "@/lib/legal"
import { CookieSettings } from "@/components/analytics"
import { Detail, LegalPage, type LegalSection } from "@/components/legal/legal-page"
import l from "@/components/legal/legal.module.css"

export const metadata: Metadata = {
  title: "Privacy Policy · Skill Otter",
  description: "What Skill Otter collects, why, who it's shared with, and how to see, correct or delete it.",
  robots: legalReady ? undefined : { index: false },
}

// Keep this true to the code. It describes the backend's `users`, `resumes` and
// `email_tokens` collections, the sign-up notice, Settings, Google sign-in, Resend email, and the cookies set by the
// backend, components/ui/sidebar.tsx and Google Analytics (components/analytics.tsx). Update it BEFORE shipping anything that changes
// those (AI features, payments, public resumes, tests, …).
const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <p>
        Skill Otter is run by <Detail name="operator" />, <Detail name="address" />. We decide how and why your personal
        data is used on Skill Otter, which makes us responsible for it. India&apos;s data protection law calls this a
        “data fiduciary”. You can reach us at <Detail name="email" />.
      </p>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <h3>When you create an account</h3>
        <ul>
          <li>
            <strong>With email:</strong> your name, email address and password. We store your password in a scrambled
            form (a hash), so we can&apos;t read it.
          </li>
          <li>
            <strong>With Google:</strong> your name, email address, profile picture and the ID Google uses for your
            account. We never see your Google password, and we don&apos;t ask for your contacts, files or Gmail. If you
            already have a Skill Otter account with the same email, we connect the two.
          </li>
        </ul>

        <h3>What you add to your profile and resumes</h3>
        <ul>
          <li>Contact details, such as your phone number, address, website and social links.</li>
          <li>Your photo, if you add one.</li>
          <li>Your summary, work experience, projects, education (including scores) and skills.</li>
          <li>The templates and colours you choose.</li>
        </ul>
        <p>
          You choose what to add. Please leave out sensitive details a resume doesn&apos;t need, such as your Aadhaar,
          PAN or bank details, health information or caste.
        </p>

        <h3>What we record automatically</h3>
        <ul>
          <li>When your account and each resume were created and last changed, and how many resumes you have.</li>
          {privacyApiReady && (
            <li>When you agreed to our Terms and to our use of your data, and which version you saw.</li>
          )}
          <li>
            Wrong password attempts in a row. After ten, we pause password log-ins to that account for 15 minutes.
          </li>
          <li>
            Technical logs. Our servers and hosting providers may record your IP address, browser type, the pages
            requested and errors.
          </li>
          <li>
            If you accept it, your visits to our public pages, through Google Analytics. See <a href="#who-we-share-with">Who we share it with</a>.
          </li>
        </ul>
        <p>
          If you type a job on our home page, we pass it to the sign-up page in the page address so we can show it back
          to you. We don&apos;t save it to your account.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How we use it",
    body: (
      <>
        <p>We use your data only to:</p>
        <ul>
          <li>create your account, confirm your email and keep you logged in;</li>
          <li>save your profile and build, show and export your resumes;</li>
          <li>keep Skill Otter secure, stop abuse and fix problems;</li>
          <li>see which public pages people visit, if you accept Google Analytics, so we can improve them;</li>
          <li>answer you when you contact us, and tell you about important changes to Skill Otter or your account;</li>
          <li>meet our legal duties.</li>
        </ul>
        <p>
          We do this because you agree to it, or because the law allows or requires it. When you sign up, we show you a
          short notice about your data and ask you to tick a box. That is separate from agreeing to our Terms. You can
          take back your consent at any time. See{" "}
          <a href="#your-rights">Your rights and choices</a>.
        </p>
      </>
    ),
  },
  {
    id: "what-we-dont-do",
    title: "What we don't do",
    body: (
      <ul>
        <li>We don&apos;t sell or rent your personal data.</li>
        <li>We don&apos;t show ads or use advertising trackers.</li>
        <li>
          We don&apos;t run analytics where you log in, sign up, reset your password or use your dashboard, so your
          profile and resumes are never part of it.
        </li>
        <li>
          We don&apos;t share your profile or resumes with employers or recruiters. Your resumes are private to your
          account, and you decide who gets the files you export.
        </li>
        <li>
          We don&apos;t send your data to AI services or use it to train AI models. If we add AI features, we will
          update this policy first and explain what is shared.
        </li>
      </ul>
    ),
  },
  {
    id: "who-we-share-with",
    title: "Who we share it with",
    body: (
      <>
        <p>We share data only with the services we need to run Skill Otter:</p>
        <div className={l.table}>
          <table>
            <thead>
              <tr>
                <th scope="col">Who</th>
                <th scope="col">Why, and what they get</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">
                  <Detail name="hosting" />
                </th>
                <td>Host our website, servers and database, which hold all the data in this policy.</td>
              </tr>
              <tr>
                <th scope="row">Resend</th>
                <td>Sends our emails. Gets your name, your email address and the message.</td>
              </tr>
              <tr>
                <th scope="row">Google</th>
                <td>
                  <strong>Google Analytics</strong>, only if you accept it. It counts visits to our public pages, so we can
                  see what people read. It gets the pages you open, what you click, how you found us, your device and browser, and your rough
                  location.
                </td>
              </tr>
              <tr>
                <th scope="row">Google sign-in</th>
                <td>
                  Only if you choose Google to sign in. Google knows you signed in to Skill Otter, and your profile picture
                  loads from Google. Google&apos;s own privacy policy covers what it does with that.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          We may also share data if the law, a court or a government authority requires it, or to protect someone from
          harm or fraud. If Skill Otter is sold or merged, your data may move to the new owner, who must keep to this
          policy. We would tell you first.
        </p>
      </>
    ),
  },
  {
    id: "where-its-stored",
    title: "Where it's stored",
    body: (
      <p>
        Our main database is in <Detail name="hostingRegion" />. Some of the services above, such as Google and Resend,
        may handle data in other countries, including the United States. When that happens, we follow India&apos;s rules
        on sending personal data abroad.
      </p>
    ),
  },
  {
    id: "how-long",
    title: "How long we keep it",
    body: (
      <>
        <div className={l.table}>
          <table>
            <thead>
              <tr>
                <th scope="col">Data</th>
                <th scope="col">Kept for</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Account and profile</th>
                <td>Until you delete your account</td>
              </tr>
              <tr>
                <th scope="row">Resumes</th>
                <td>Until you delete them or your account</td>
              </tr>
              <tr>
                <th scope="row">Resumes you delete</th>
                <td>30 days, so they can be restored, then erased</td>
              </tr>
              <tr>
                <th scope="row">Email confirmation links</th>
                <td>24 hours, or until used</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Copies in backups and technical logs may last a little longer, until they are replaced on their normal
          schedule.
        </p>
        <p>
          <strong>The law may make us keep some data for longer, even after you delete it.</strong> India&apos;s data
          protection rules will require services like ours to keep personal data and records of how it was used for at
          least one year, for certain legal purposes. Once that applies to us, we will keep the data out of your account
          and everyday use, use it only for those purposes, and then erase it.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: (
      <>
        <p>
          Most of our cookies make Skill Otter work. Two are for Google Analytics, and they are only set if you accept
          them. None are for advertising.
        </p>
        <div className={l.table}>
          <table>
            <thead>
              <tr>
                <th scope="col">Cookie</th>
                <th scope="col">What it does</th>
                <th scope="col">Lasts</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">skillie_session</th>
                <td>Keeps you logged in. Its contents are encrypted.</td>
                <td>7 days, or until you log out</td>
              </tr>
              <tr>
                <th scope="row">google_oauth_state, google_code_verifier</th>
                <td>Protect you while you sign in with Google.</td>
                <td>Up to 10 minutes</td>
              </tr>
              <tr>
                <th scope="row">sidebar_state</th>
                <td>Remembers whether your dashboard sidebar is open.</td>
                <td>7 days</td>
              </tr>
              <tr>
                <th scope="row">_ga, _ga_PBFE5RR231</th>
                <td>Let Google Analytics tell one visitor from another on our public pages.</td>
                <td>Up to 2 years</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          You can change your answer about Google Analytics at any time: <CookieSettings className={l.linkButton} />. If
          you say no after saying yes, we stop counting and delete its cookies. Your answer is saved in your browser, and
          Skill Otter works the same either way.
        </p>
        <p>
          You can also block or delete cookies in your browser, but you can&apos;t stay logged in without the first one.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights and choices",
    body: (
      <>
        <p>In Skill Otter, at any time, you can:</p>
        <ul>
          <li>correct or update your profile and resumes;</li>
          <li>export or delete your resumes;</li>
          <li>
            download a copy of your account, profile and resumes in{" "}
            <Link href="/dashboard/settings">Settings</Link>;
          </li>
          <li>
            take back your consent and have your account deleted, also from{" "}
            <Link href="/dashboard/settings">Settings</Link>.
          </li>
        </ul>
        <p>
          If you take back your consent, we have to close your account, because Skill Otter can&apos;t work without this
          data. That doesn&apos;t affect anything we did before.
        </p>
        <p>You can also ask us to:</p>
        <ul>
          <li>give you a summary of the data we hold about you, how we use it and who we shared it with;</li>
          <li>correct, complete or erase anything you can&apos;t change yourself;</li>
          <li>record someone you choose to use these rights for you if you die or can&apos;t act for yourself.</li>
        </ul>
        <p>
          Email <Detail name="email" /> from the address on your account and tell us what you need. We don&apos;t ask for
          ID documents to start, but we may need to check that it&apos;s you. It is free, and we will act within 30 days.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "How we protect it",
    body: (
      <p>
        Passwords are hashed, log-in cookies are encrypted, and each account can only open its own profile and resumes.
        No online service can promise perfect security. If a breach affects your data, we will tell you and the Data
        Protection Board of India without delay. We will explain what happened, how it could affect you, what we are
        doing about it, what you can do to stay safe, and who to contact.
      </p>
    ),
  },
  {
    id: "age",
    title: "Age limit",
    body: (
      <p>
        Skill Otter is for people aged 18 and over. We don&apos;t knowingly collect data from anyone younger. If you think
        someone under 18 has an account, email us and we will delete it.
      </p>
    ),
  },
  {
    id: "complaints",
    title: "Questions and complaints",
    body: (
      <>
        <p>
          Our Grievance Officer is <Detail name="grievanceOfficer" />. Email <Detail name="email" /> or write to{" "}
          <Detail name="address" />.
        </p>
        <p>
          We will confirm we received your complaint within 24 hours and aim to resolve it within 15 days.
        </p>
        <p>
          If we don&apos;t answer, or you aren&apos;t happy with our answer, you can complain to the Data Protection
          Board of India. The law asks you to come to us first. The Board works online, and its website is{" "}
          <a href={boardUrl}>dpbi.gov.in</a>. Keep a copy of what you sent us and our reply, so you can show them.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We will update this page when Skill Otter changes, and change the date at the top. If a change matters to you, such
        as collecting new data or sharing it with someone new, we will email you before it takes effect, and ask for
        your consent where the law requires it.
      </p>
    ),
  },
]

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={
        <p>
          This policy explains what personal data Skill Otter collects, why we need it, and the choices you have. It goes
          with our <Link href="/terms">Terms of Use</Link>.
        </p>
      }
      summary={[
        "We collect your name, your email and what you put in your profile and resumes.",
        "We use it to run Skill Otter. We don't sell it or show ads. Google Analytics counts visits to our public pages only if you accept it.",
        "Your resumes are private. We don't send them to employers.",
        "You can download your data, take back your consent or have your account deleted at any time, from Settings.",
      ]}
      sections={sections}
      other={{ label: "Terms of Use", href: "/terms" }}
    />
  )
}
