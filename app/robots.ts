import type { MetadataRoute } from "next"

import { siteUrl } from "@/lib/site"

// Pages marked `noindex` aren't listed here: search engines must be able to open a page
// to see that mark.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/dashboard"] },
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
