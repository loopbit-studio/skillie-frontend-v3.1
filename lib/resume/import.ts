import { normalize } from "./document"
import type { ResumeDocument } from "./types"

export const NOT_A_RESUME =
  "That file isn't a resume. Choose a .json resume exported from Skill Otter, or a JSON Resume file."

const isObj = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === "object" && !Array.isArray(value)

const SECTIONS = ["work", "education", "projects", "skills"]

/** True for the formats `normalize` understands: this app's, JSON Resume and the first builder's. */
function looksLikeResume(value: unknown) {
  if (!isObj(value)) return false
  if (isObj(value.basics) || typeof value.firstName === "string" || Array.isArray(value.experience)) return true
  return SECTIONS.some((key) => {
    const section = value[key]
    return Array.isArray(section) && section.some(isObj)
  })
}

/**
 * Read an imported file's text. `normalize` turns anything into a valid document, so a
 * wrong file would come out as an empty resume; this refuses it instead.
 */
export function parseResumeFile(text: string): { data: unknown; document: ResumeDocument } | null {
  try {
    const data: unknown = JSON.parse(text)
    return looksLikeResume(data) ? { data, document: normalize(data) } : null
  } catch {
    return null
  }
}
