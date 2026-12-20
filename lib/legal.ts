// Facts the Privacy Policy (/privacy) and Terms (/terms) need that only the
// business can supply. Fill in every `null`. Until then both pages show a
// "Draft" banner, are kept out of search, and production neither links to them
// (footer) nor asks anyone to agree to them (sign-up, log-in).

type LegalDetails = {
  /** Registered name of the company or person that runs Skill Otter. */
  operator: string | null
  /** Full postal address. */
  address: string | null
  /** A monitored inbox for privacy requests, complaints and questions. */
  email: string | null
  /** Person who handles complaints and data requests. */
  grievanceOfficer: string | null
  /** Who hosts the site, the API and the database, e.g. "Vercel and MongoDB Atlas". */
  hosting: string | null
  /** Where that data is stored, e.g. "Mumbai, India". */
  hostingRegion: string | null
  /** City whose courts hear disputes. */
  courtsCity: string | null
}

export const legal: LegalDetails = {
  operator: null,
  address: null,
  email: null,
  grievanceOfficer: null,
  hosting: null,
  hostingRegion: null,
  courtsCity: null,
}

/**
 * Date of the current Privacy Policy, Terms and sign-up data notice. Change it whenever
 * any of the three changes. Sign-up sends it to the backend as the version agreed to.
 */
export const legalVersion = "2026-12-20"

/** The same date, as shown on the pages. */
export const legalUpdated = new Date(legalVersion).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
})

/**
 * Set to true once the backend work in `../docs/dpdp-backend-changes.md` is live: saving
 * consent, refusing new Google accounts without it, and deleting accounts. Until then
 * Settings asks people to email us to delete their account.
 */
export const privacyApiReady = false

/** The Data Protection Board of India, which hears complaints people couldn't settle with us. */
export const boardUrl = "https://dpbi.gov.in/"

/** True once every detail above is filled in. */
export const legalReady = Object.values(legal).every(Boolean)

/** Link to the pages: always while developing, in production only when complete. */
export const showLegalLinks = legalReady || process.env.NODE_ENV !== "production"
