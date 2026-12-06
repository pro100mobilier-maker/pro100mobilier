"use client"

import { CONSENT_KEY, CONSENT_MAX_DAYS, CONSENT_VERSION } from "@/lib/consent-config"

/**
 * Cookie consent, kept in the visitor's browser.
 * "necesare" are always on. Statistics and marketing stay off until the visitor turns them on.
 * Tag Manager loads either way, with Consent Mode denied until the matching choice.
 * Listen for CONSENT_EVENT to apply a save or a withdrawal.
 */

export type ConsentCategory = "statistici" | "marketing"

export type Consent = {
  necesare: true
  statistici: boolean
  /** Google Ads measurement. Separate from statistics, because it is a different purpose. */
  marketing: boolean
  /** ISO date of the choice. A choice older than CONSENT_MAX_DAYS is asked again. */
  data: string
  versiune: number
}

export const CONSENT_EVENT = "pro100:consimtamant"
export const OPEN_SETTINGS_EVENT = "pro100:setari-cookies"

export function readConsent(): Consent | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Consent
    const age = (Date.now() - new Date(parsed.data).getTime()) / 86_400_000
    if (parsed.versiune !== CONSENT_VERSION || !(age < CONSENT_MAX_DAYS)) return null
    return {
      necesare: true,
      statistici: parsed.statistici === true,
      marketing: parsed.marketing === true,
      data: parsed.data,
      versiune: parsed.versiune,
    }
  } catch {
    return null
  }
}

/** Stores both optional categories. Either one can be withdrawn later from the same banner. */
export function saveConsent(choice: { statistici: boolean; marketing: boolean }): Consent {
  const consent: Consent = {
    necesare: true,
    statistici: choice.statistici,
    marketing: choice.marketing,
    data: new Date().toISOString(),
    versiune: CONSENT_VERSION,
  }
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(consent))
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
