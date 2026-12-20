"use client"

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react"

import { fitText } from "./fit-text"

/** Shrinks the `data-fit` text inside it, so a server-rendered sheet can be fitted too. */
export function FitTextBox({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => fitText(ref.current), [children])

  // Again once the web fonts arrive, since fitting measures real glyphs.
  useEffect(() => {
    let cancelled = false
    document.fonts?.ready.then(() => {
      if (!cancelled) fitText(ref.current)
    })
    return () => {
      cancelled = true
    }
  }, [])

  return <div ref={ref}>{children}</div>
}
