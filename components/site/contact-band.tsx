import { ContactActions } from "@/components/site/contact-actions"
import { LeadLink } from "@/components/site/lead-link"
import { Reveal } from "@/components/site/reveal"
import { Shell } from "@/components/site/shell"
import { SplitHeading } from "@/components/site/split-heading"
import { site } from "@/lib/site"

/**
 * Closing band on grafit. It asks for the one thing the work starts from: a picture.
 * The number is set large, because on this site the number is the form.
 */
export function ContactBand() {
  return (
    <section className="relative overflow-hidden bg-grafit text-cream">
      <div aria-hidden="true" className="slats pointer-events-none absolute inset-y-0 left-0 w-24 text-cream opacity-[0.04] md:w-48" />
      <Reveal>
        <Shell className="relative py-24 md:py-32">
          <p className="reveal-item t-eyebrow text-greige">Primul pas</p>
          <SplitHeading className="t-display mt-6 max-w-[13ch] !text-[clamp(2.6rem,7vw,5.5rem)]">
            Totul începe cu o <em className="t-em">imagine</em>.
          </SplitHeading>

          <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12 md:items-end">
            <div className="reveal-item md:col-span-7">
              <div className="reveal-rule h-px bg-cream/20" />
              <LeadLink
                href={site.phoneHref}
                method="phone"
                className="group mt-6 inline-flex items-baseline gap-4 font-display text-[clamp(2.25rem,6vw,4.25rem)] font-[360] leading-none tracking-[-0.02em] tnum"
              >
                <span className="u-link">{site.phoneDisplay}</span>
                <span aria-hidden="true" className="text-teracota transition-transform duration-500 group-hover:translate-x-2">
                  →
                </span>
              </LeadLink>
              <LeadLink href={site.emailHref} method="email" className="u-link mt-5 inline-block text-cream/70 hover:text-cream">
                {site.email}
              </LeadLink>
            </div>

            <div className="reveal-item md:col-span-4 md:col-start-9">
              <p className="t-body max-w-sm text-cream/70">
                Trimiteți fotografia, schița sau imaginea generată pe WhatsApp. Răspundem de la fabrică.
              </p>
              <ContactActions tone="dark" className="mt-8" />
            </div>
          </div>
        </Shell>
      </Reveal>
    </section>
  )
}
