"use client"

/**
 * Cookie consent, kept in the visitor's browser.
 * "necesare" are always on. "statistici" is off until the visitor turns it on.
 * Any future analytics script must check `hasConsent("statistici")` before it loads,
 * and listen for CONSENT_EVENT to react to a change.
 */

export type ConsentCategory = "statistici"

export type Consent = {
  necesare: true
  statistici: boolean
  /** ISO date of the choice. A choice older than CONSENT_MAX_DAYS is asked again. */
  data: string
  versiune: number
}

const KEY = "pro100-consimtamant"
const VERSION = 1
const CONSENT_MAX_DAYS = 365

export const CONSENT_EVENT = "pro100:consimtamant"
export const OPEN_SETTINGS_EVENT = "pro100:setari-cookies"

export function readConsent(): Consent | null {
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Consent
    const age = (Date.now() - new Date(parsed.data).getTime()) / 86_400_000
    if (parsed.versiune !== VERSION || !(age < CONSENT_MAX_DAYS)) return null
    return parsed
  } catch {
    return null
  }
}

export function saveConsent(statistici: boolean): Consent {
  const consent: Consent = { necesare: true, statistici, data: new Date().toISOString(), versiune: VERSION }
  try {
    window.localStorage.setItem(KEY, JSON.stringify(consent))
  } catch {
    // Private mode or blocked storage: the choice holds for this visit only.
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: consent }))
  return consent
}

export function hasConsent(category: ConsentCategory) {
  return readConsent()?.[category] === true
}

/** Reopens the banner on its settings view. Used by the footer link and the policy page. */
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))
}
