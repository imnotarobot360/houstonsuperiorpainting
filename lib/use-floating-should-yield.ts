"use client"

import { useEffect, useState } from "react"

/**
 * True while a form, the footer, or an in-page phone or estimate button sits in
 * the bottom band of the screen where the floating chat button lives (owner
 * brief 2026-10-27, phase 3), so the button never covers them. Also true while
 * any form field has focus.
 */
// Forms, the footer, and the in-page phone and estimate buttons.
const YIELD_TO =
  "main form, footer, main a[href^='tel:'], main a[href*='estimate'], main button[type=submit], main a[class*='bg-secondary'], main a[class*='bg-primary']"

export function useFloatingShouldYield() {
  const [covered, setCovered] = useState(false)
  useEffect(() => {
    const visible = new Set<Element>()
    let focused = false
    const update = () => {
      for (const el of visible) if (!el.isConnected) visible.delete(el)
      setCovered(focused || visible.size > 0)
    }
    // Only the bottom 170px of the viewport: the button plus the sticky bar.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target)
          else visible.delete(e.target)
        }
        update()
      },
      { rootMargin: `-${Math.max(0, window.innerHeight - 170)}px 0px 0px 0px` },
    )
    const watch = () => document.querySelectorAll(YIELD_TO).forEach((el) => io.observe(el))
    watch()
    // Forms can mount after hydration (client-side navigation, step changes).
    let queued = false
    const mo = new MutationObserver(() => {
      if (queued) return
      queued = true
      requestAnimationFrame(() => {
        queued = false
        watch()
        update()
      })
    })
    mo.observe(document.body, { childList: true, subtree: true })
    const isField = (t: EventTarget | null) => t instanceof HTMLElement && t.matches("input, select, textarea")
    const onIn = (e: FocusEvent) => { if (isField(e.target) && !(e.target as HTMLElement).closest("[data-message-box]")) { focused = true; update() } }
    const onOut = (e: FocusEvent) => { if (isField(e.target)) { focused = false; update() } }
    document.addEventListener("focusin", onIn)
    document.addEventListener("focusout", onOut)
    return () => {
      io.disconnect()
      mo.disconnect()
      document.removeEventListener("focusin", onIn)
      document.removeEventListener("focusout", onOut)
    }
  }, [])
  return covered
}
