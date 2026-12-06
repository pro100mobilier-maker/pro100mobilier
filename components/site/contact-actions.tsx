import { Phone } from "lucide-react"

import { LeadLink } from "@/components/site/lead-link"
import { site, whatsappHref } from "@/lib/site"
import { cn } from "@/lib/utils"

/** Recognizable mark, drawn inline so the button does not depend on a brand icon pack. */
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("h-4 w-4", className)}>
      <path
        fill="currentColor"
        d="M20.5 3.5A11 11 0 0 0 2.1 17.8L1 23l5.3-1.1A11 11 0 0 0 12 23a11 11 0 0 0 8.5-19.5zM12 21a9 9 0 0 1-4.6-1.3l-.3-.2-3.2.8.8-3.1-.2-.3A9 9 0 1 1 12 21zm5-6.8c-.3-.1-1.6-.8-1.8-.9s-.4-.1-.6.1-.7.9-.8 1-.3.2-.6.1a7.4 7.4 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.5-.6a.5.5 0 0 0 0-.5c0-.1-.6-1.4-.8-1.9s-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.6 4.1 3.6 3.6 0 0 0 1.6.3 2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.2-.3-.2-.6-.3z"
      />
    </svg>
  )
}

/**
 * Shared cut of the two actions: tracked sans, a hard offset shadow like a board standing proud
 * of the wall. Hover lifts it off the shadow; a press seats it flush, the way a door closes.
 */
const control =
  "group/btn inline-flex items-center justify-center gap-2.5 font-medium tracking-[0.06em] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-x-px hover:-translate-y-px active:translate-x-[3px] active:translate-y-[3px] active:shadow-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teracota"

/** Call and WhatsApp. These are the only ways to start a project. */
export function ContactActions({
  size = "md",
  tone = "light",
  className,
}: {
  size?: "md" | "lg"
  /** "dark" when the buttons sit on a photograph or on grafit, where a grafit shadow would vanish. */
  tone?: "light" | "dark"
  className?: string
}) {
  const sizing = size === "lg" ? "min-h-12 px-6 text-[0.95rem]" : "min-h-11 px-5 text-sm"
  const dark = tone === "dark"

  return (
    <div className={cn("flex flex-wrap gap-4", className)}>
      <LeadLink
        href={site.phoneHref}
        method="phone"
        className={cn(
          control,
          sizing,
          "bg-teracota text-cream",
          dark
            ? "shadow-[4px_4px_0_0_rgba(244,239,232,0.85)] hover:shadow-[5px_5px_0_0_rgba(244,239,232,0.85)]"
            : "shadow-[4px_4px_0_0_#23201D] hover:shadow-[5px_5px_0_0_#23201D]",
        )}
      >
        <Phone className="h-4 w-4 transition-transform duration-500 group-hover/btn:-rotate-12" aria-hidden="true" />
        Sună
      </LeadLink>
      <LeadLink
        href={whatsappHref}
        method="whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          control,
          sizing,
          dark
            ? "border border-cream/70 bg-transparent text-cream shadow-[4px_4px_0_0_rgba(244,239,232,0.25)] backdrop-blur-[2px] hover:bg-cream hover:text-grafit"
            : "border border-grafit bg-cream text-grafit shadow-[4px_4px_0_0_#D9CFC2] hover:shadow-[5px_5px_0_0_#D9CFC2]",
        )}
      >
        <WhatsAppIcon />
        WhatsApp
      </LeadLink>
    </div>
  )
}

/** Fixed bar for small screens. Same fills, no shadow, so it sits flush on the edge. */
export function ContactBar() {
  return (
    <nav
      aria-label="Contact rapid"
      className="fixed inset-x-0 bottom-0 z-40 pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="grid grid-cols-2">
        <LeadLink
          href={site.phoneHref}
          method="phone"
          className="inline-flex min-h-14 items-center justify-center gap-2 bg-teracota text-sm font-medium tracking-[0.06em] text-cream transition-colors active:bg-[#9c4826]"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Sună
        </LeadLink>
        <LeadLink
          href={whatsappHref}
          method="whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-14 items-center justify-center gap-2 border-t border-grafit/15 bg-cream text-sm font-medium tracking-[0.06em] text-grafit transition-colors active:bg-greige"
        >
          <WhatsAppIcon />
          WhatsApp
        </LeadLink>
      </div>
    </nav>
  )
}
