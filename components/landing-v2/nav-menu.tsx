"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Menu01Icon } from "@hugeicons/core-free-icons"

import s from "./v2.module.css"

/**
 * The phone and tablet menu. A plain <details>, so it opens without JS; this adds
 * closing it when a link is tapped (the links jump within the page, so nothing else
 * would), when tapping outside, and with Escape.
 */
export function NavMenu({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    const close = () => ref.current?.removeAttribute("open")

    const onPointerDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) close()
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !ref.current?.open) return
      close()
      ref.current.querySelector("summary")?.focus()
    }

    document.addEventListener("pointerdown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("pointerdown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [])

  return (
    <details ref={ref} className={s.navMenu}>
      <summary aria-label="Menu">
        <HugeiconsIcon icon={Menu01Icon} size={22} strokeWidth={2} aria-hidden="true" />
      </summary>
      <div
        className={s.navSheet}
        onClick={(event) => {
          if ((event.target as Element).closest("a")) ref.current?.removeAttribute("open")
        }}
      >
        {children}
      </div>
    </details>
  )
}
