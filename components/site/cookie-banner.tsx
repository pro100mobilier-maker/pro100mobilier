"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

import { OPEN_SETTINGS_EVENT, readConsent, saveConsent } from "@/lib/consent"
import { cn } from "@/lib/utils"

/** One optional category. The switch is a button so it stays a control, not a native checkbox skin. */
function ConsentSwitch({
  id,
  label,
  hint,
  checked,
  onToggle,
}: {
  id: string
  label: string
  hint: string
  checked: boolean
  onToggle: () => void
}) {
  return (
    <li className="flex items-center justify-between gap-4 py-3">
      <label htmlFor={id}>
        <span className="block font-medium">{label}</span>
        <span className="t-caption text-grafit/55">{hint}</span>
      </label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onToggle}
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-full border transition-colors duration-300",
          checked ? "border-teracota bg-teracota" : "border-grafit/30 bg-greige/60",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-[1.125rem] w-[1.125rem] rounded-full bg-cream shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
            checked ? "translate-x-[1.3rem]" : "translate-x-0.5",
          )}
        />
        <span className="sr-only">{label}</span>
      </button>
    </li>
  )
}

/**
 * Consent card. Asks once, after the first screen has settled, never as a wall over the page.
 * "Doar necesare" sits beside "Accept toate" at the same weight: refusing is as easy as agreeing.
 * On phones it rests above the call bar; on desktop it sits in the lower-left corner.
 */
export function CookieBanner() {
  const [open, setOpen] = useState(false)
  const [shown, setShown] = useState(false)
  const [details, setDetails] = useState(false)
  const [stats, setStats] = useState(false)
  const [marketing, setMarketing] = useState(false)

  useEffect(() => {
    const existing = readConsent()
    let timer: number | undefined
    if (!existing) timer = window.setTimeout(() => setOpen(true), 1800)
    else {
      setStats(existing.statistici)
      setMarketing(existing.marketing)
    }

    const reopen = () => {
      const saved = readConsent()
      setStats(saved?.statistici ?? false)
      setMarketing(saved?.marketing ?? false)
      setDetails(true)
      setOpen(true)
    }
    window.addEventListener(OPEN_SETTINGS_EVENT, reopen)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener(OPEN_SETTINGS_EVENT, reopen)
    }
  }, [])

  // Mount first, then flip the class, so the card slides in instead of appearing.
  useEffect(() => {
    if (!open) return
    const id = requestAnimationFrame(() => setShown(true))
    return () => cancelAnimationFrame(id)
  }, [open])

  const close = (choice: { statistici: boolean; marketing: boolean }) => {
    saveConsent(choice)
    setShown(false)
    window.setTimeout(() => {
      setOpen(false)
      setDetails(false)
    }, 450)
  }

  if (!open) return null

  const button =
    "inline-flex min-h-11 flex-1 items-center justify-center px-4 text-sm font-medium tracking-[0.02em] transition-[transform,background-color,color] duration-300 active:translate-y-px"

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookies-titlu"
      className={cn(
        "fixed inset-x-3 bottom-[calc(3.5rem+env(safe-area-inset-bottom)+0.75rem)] z-[65] max-w-[26rem] md:bottom-6 md:left-6 md:right-auto",
        "transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
        shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
      )}
    >
      <div className="relative overflow-hidden border border-grafit/15 bg-cream text-grafit shadow-[6px_6px_0_0_rgba(35,32,29,0.9)]">
        <span aria-hidden="true" className="slats absolute inset-y-0 left-0 w-2.5 text-teracota opacity-70" />
        <div className="py-5 pl-7 pr-5">
          <p className="t-eyebrow text-teracota">Cookies</p>
          <h2 id="cookies-titlu" className="t-h3 mt-2 !text-[1.35rem]">
            Doar ce e necesar, dacă preferați.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-grafit/75">
            Site-ul folosește cookie-uri necesare ca să funcționeze. Cu acordul dumneavoastră, putem folosi cookie-uri de
            statistică, ca să vedem ce pagini sunt utile, și cookie-uri de marketing, ca să măsurăm reclamele Google.{" "}
            <Link href="/politica-cookies" className="u-link text-grafit">
              Politica de cookies
            </Link>
          </p>

          {details ? (
            <ul className="mt-4 divide-y divide-grafit/10 border-y border-grafit/10 text-sm">
              <li className="flex items-center justify-between gap-4 py-3">
                <span>
                  <span className="block font-medium">Necesare</span>
                  <span className="t-caption text-grafit/55">Mereu active</span>
                </span>
                <span className="t-caption text-grafit/55">Pornit</span>
              </li>
              <ConsentSwitch
                id="cookie-statistici"
                label="Statistici"
                hint="Vizite anonime, pe pagini"
                checked={stats}
                onToggle={() => setStats((v) => !v)}
              />
              <ConsentSwitch
                id="cookie-marketing"
                label="Marketing"
                hint="Măsurarea reclamelor Google"
                checked={marketing}
                onToggle={() => setMarketing((v) => !v)}
              />
            </ul>
          ) : null}

          <div className="mt-5 flex gap-2">
            <button
              type="button"
              onClick={() => close({ statistici: false, marketing: false })}
              className={cn(button, "border border-grafit bg-cream hover:bg-greige/50")}
            >
              Doar necesare
            </button>
            {details ? (
              <button
                type="button"
                onClick={() => close({ statistici: stats, marketing })}
                className={cn(button, "bg-grafit text-cream hover:bg-teracota")}
              >
                Salvează
              </button>
            ) : (
              <button
                type="button"
                onClick={() => close({ statistici: true, marketing: true })}
                className={cn(button, "bg-grafit text-cream hover:bg-teracota")}
              >
                Accept toate
              </button>
            )}
          </div>
          {!details ? (
            <button type="button" onClick={() => setDetails(true)} className="u-link t-caption mt-3 text-grafit/60 hover:text-grafit">
              Aleg eu
            </button>
          ) : null}
        </div>
      </div>
    </div>
  )
}

/** Footer and policy-page trigger. A button, because it opens a control, not a page. */
export function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))}
      className={cn("u-link text-left", className)}
    >
      Setări cookies
    </button>
  )
}
