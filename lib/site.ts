// The site's public address, for links that must be complete: the sitemap, robots.txt and
// the preview image shown when someone shares a page. Set SITE_URL (see .env.example).
// On Vercel it falls back to the project's production domain.
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL

export const siteUrl = (
  process.env.SITE_URL || (vercelDomain ? `https://${vercelDomain}` : "http://localhost:3000")
).replace(/\/$/, "")
