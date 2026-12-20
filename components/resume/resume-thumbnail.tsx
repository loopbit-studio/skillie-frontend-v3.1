import { cn } from "@/lib/utils"
import type { ResumeDocument } from "@/lib/resume/types"

import { FitTextBox } from "./fit-text-box"
import { ResumeSheet } from "./resume-sheet"

/**
 * The first page of a resume, scaled down. Not interactive, so it renders on
 * the server, e.g. for dashboard cards; only the text fitting runs in the browser.
 */
export function ResumeThumbnail({
  doc,
  template,
  scale = 0.2,
  className,
}: {
  doc: ResumeDocument
  template?: string
  scale?: number
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      inert
      className={cn("relative shrink-0 overflow-hidden", className)}
      style={{ width: `calc(210mm * ${scale})`, height: `calc(297mm * ${scale})` }}
    >
      <div className="absolute top-0 left-0 origin-top-left" style={{ transform: `scale(${scale})` }}>
        {/* No links: thumbnails are placed inside links and buttons. */}
        <FitTextBox>
          <ResumeSheet doc={doc} template={template} links={false} />
        </FitTextBox>
      </div>
    </div>
  )
}
