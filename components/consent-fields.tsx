import { boardUrl, legal } from "@/lib/legal"

// The links open in a new tab so nobody loses what they typed in the form.
function NewTabLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="rounded-sm font-semibold text-primary underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

function ConsentBox({ name, ticked, children }: { name: string; ticked?: boolean; children: React.ReactNode }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 text-sm text-foreground">
      <input
        type="checkbox"
        name={name}
        defaultChecked={ticked}
        required
        className="mt-px size-5 shrink-0 cursor-pointer accent-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
      />
      <span>{children}</span>
    </label>
  )
}

/**
 * The data notice and the two boxes people tick to create an account. India's data
 * protection law (DPDP Act s. 5 and 6, Rule 3) wants this notice to make sense on its own,
 * and the consent to be separate from the Terms and never ticked for them.
 *
 * Changing this text means changing `legalVersion` in lib/legal.ts: it is what gets
 * recorded as the version the person agreed to.
 */
export function ConsentFields({ ticked }: { ticked?: boolean }) {
  return (
    <div className="flex flex-col gap-4">
      <section
        aria-labelledby="data-notice"
        className="flex flex-col gap-2.5 rounded-xl border-2 border-current/20 p-4 text-[13px] leading-relaxed"
      >
        <h2 id="data-notice" className="text-sm font-bold text-foreground">
          How Skill Otter uses your data
        </h2>
        <p>
          <strong className="text-foreground">What we use:</strong> your name, email and password. With Google: your
          name, email, photo and Google account ID. Also what you add to your profile and resumes, and technical logs
          such as your IP address.
        </p>
        <p>
          <strong className="text-foreground">Why:</strong> to run your account, to build and export your resumes, and
          to keep Skill Otter secure. We don&apos;t sell your data or show ads.
        </p>
        <p>
          <strong className="text-foreground">Your choice:</strong> see, correct or delete your data, or take back your
          consent, at any time. Go to Settings in your dashboard.
        </p>
        <p>
          <strong className="text-foreground">Not happy?</strong> Write to our Grievance Officer
          {legal.email && (
            <>
              {" "}
              at <a href={`mailto:${legal.email}`}>{legal.email}</a>
            </>
          )}
          . If that doesn&apos;t solve it, you can complain to the{" "}
          <NewTabLink href={boardUrl}>Data Protection Board of India</NewTabLink>.
        </p>
        <p>
          More detail is in our <NewTabLink href="/privacy">Privacy Policy</NewTabLink>.
        </p>
      </section>

      <ConsentBox name="privacyConsent" ticked={ticked}>
        I agree to Skill Otter using my personal data as described above.
      </ConsentBox>
      <ConsentBox name="termsAccepted" ticked={ticked}>
        I&apos;m 18 or over, and I agree to the <NewTabLink href="/terms">Terms of Use</NewTabLink>.
      </ConsentBox>
    </div>
  )
}
