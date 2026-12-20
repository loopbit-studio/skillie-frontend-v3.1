// The visitor's answer to "can we count your visit?", kept in their browser. Google Analytics
// doesn't load until it is "yes" (components/analytics.tsx).

import { useSyncExternalStore } from "react"

type Choice = "yes" | "no" | null

const KEY = "analytics_choice"

let choice: Choice = null
let loaded = false
/** The button that opened the question again, so focus can go back to it. */
let openedBy: HTMLElement | null = null
let reopened = false

const listeners = new Set<() => void>()
const notify = () => listeners.forEach((listener) => listener())

function read() {
  try {
    const saved = localStorage.getItem(KEY)
    choice = saved === "yes" || saved === "no" ? saved : null
  } catch {
    // Storage is blocked: keep the answer for this page load only.
  }
  loaded = true
}

function onStorage(event: StorageEvent) {
  if (event.key !== KEY && event.key !== null) return
  read()
  notify()
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onStorage)
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) window.removeEventListener("storage", onStorage)
  }
}

export function saveChoice(next: "yes" | "no") {
  choice = next
  reopened = false
  try {
    localStorage.setItem(KEY, next)
  } catch {
    // See read().
  }
  notify()
  openedBy?.focus()
  openedBy = null
}

/** Ask again, from a "Cookie settings" button. */
export function reopenQuestion(button: HTMLElement) {
  openedBy = button
  reopened = true
  notify()
}

/** `choice` is undefined while the page is still server HTML. */
export function useAnalyticsChoice(): { choice: Choice | undefined; reopened: boolean } {
  const current = useSyncExternalStore<Choice | undefined>(
    subscribe,
    () => {
      if (!loaded) read()
      return choice
    },
    () => undefined
  )
  const asked = useSyncExternalStore(
    subscribe,
    () => reopened,
    () => false
  )
  return { choice: current, reopened: asked }
}
