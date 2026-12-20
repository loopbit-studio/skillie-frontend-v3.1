import { notFound } from "next/navigation"

/**
 * For pages that only compare designs (/refernace, /landing, /landing-1): they open while
 * developing and answer "not found" on the live site.
 */
export function previewOnly() {
  if (process.env.NODE_ENV === "production") notFound()
}
