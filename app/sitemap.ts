import type { MetadataRoute } from "next"

import { legal, legalReady } from "@/lib/legal"
import { siteUrl } from "@/lib/site"
import { featureHref, upcoming } from "@/components/site/features"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/how-it-works",
    "/features",
    ...upcoming.map((feature) => featureHref(feature.slug)),
    "/whats-live",
    "/pricing",
    ...(legal.email ? ["/contact"] : []),
    "/signup",
    "/login",
    // Privacy and Terms are drafts, kept out of search, until every business detail is filled in.
    ...(legalReady ? ["/privacy", "/terms"] : []),
  ]
  return paths.map((path) => ({ url: `${siteUrl}${path}` }))
}
