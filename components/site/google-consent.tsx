"use client"

import { useEffect, useRef } from "react"
import { usePathname, useSearchParams } from "next/navigation"

import { CONSENT_EVENT, type Consent } from "@/lib/consent"
import { trackPageView, updateGoogleConsent } from "@/lib/gtm"

/**
 * Keeps Consent Mode in step with the banner, and sends a page view after the first load.
 * Tag Manager already records the document request, so the first path is not pushed again.
 */
export function GoogleConsent() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const seenPath = useRef<string | null>(null)

  useEffect(() => {
    const onConsent = (event: Event) => {
      const detail = (event as CustomEvent<Consent>).detail
      if (!detail) return
      updateGoogleConsent(detail)
    }
    window.addEventListener(CONSENT_EVENT, onConsent)
    return () => window.removeEventListener(CONSENT_EVENT, onConsent)
  }, [])

  useEffect(() => {
    const query = searchParams.toString()
    const path = query ? `${pathname}?${query}` : pathname
    // Same path, including the first visit, stays with Tag Manager's built-in page view.
    if (seenPath.current === null || seenPath.current === path) {
      seenPath.current = path
      return
    }
    seenPath.current = path
    trackPageView(path)
  }, [pathname, searchParams])

  return null
}
