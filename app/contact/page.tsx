import type { Metadata } from "next"

import { ContactActions } from "@/components/site/contact-actions"
import { LeadLink } from "@/components/site/lead-link"
import { Eyebrow } from "@/components/site/eyebrow"
import { Reveal } from "@/components/site/reveal"
import { Shell } from "@/components/site/shell"
import { SplitHeading } from "@/components/site/split-heading"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact",
  description: "Sunați la 0793 333 123, scrieți pe WhatsApp sau trimiteți un email la pro100mobilier@gmail.com. Fabrica din Constanța.",
}

/** No form. The number is the page. */
export default function ContactPage() {
  return (
    <section className="relative overflow-hidden bg-cream pb-28 pt-32 md:pb-36 md:pt-44">
      <div aria-hidden="true" className="slats pointer-events-none absolute inset-y-0 right-0 hidden w-1/4 text-grafit opacity-[0.05] md:block" />
      <Reveal>
        <Shell className="relative">
          <Eyebrow index="01">Contact</Eyebrow>
          <SplitHeading as="h1" trigger="load" delay={0.1} className="t-display mt-6 max-w-[12ch] !text-[clamp(2.6rem,7vw,5.5rem)]">
            Sunați. Sau trimiteți <em className="t-em">imaginea</em>.
          </SplitHeading>

          <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-12">
            <div className="reveal-item md:col-span-7">
              <div className="reveal-rule h-px bg-grafit/15" />
              <p className="t-eyebrow mt-6 text-grafit/45">Telefon și WhatsApp</p>
              <LeadLink
                href={site.phoneHref}
                method="phone"
                className="group mt-3 inline-flex items-baseline gap-4 font-display text-[clamp(2.6rem,8vw,5.5rem)] font-[360] leading-none tracking-[-0.025em] tnum transition-colors hover:text-teracota"
              >
                <span className="u-link">{site.phoneDisplay}</span>
              </LeadLink>
              <ContactActions size="lg" className="mt-10" />
            </div>

            <dl className="reveal-item grid content-start gap-8 md:col-span-4 md:col-start-9">
              <div>
                <div className="reveal-rule h-px bg-grafit/15" />
                <dt className="t-eyebrow mt-6 text-grafit/45">Email</dt>
                <dd className="mt-2">
                  <LeadLink href={site.emailHref} method="email" className="u-link text-lg hover:text-teracota">
                    {site.email}
                  </LeadLink>
                </dd>
              </div>
              <div>
                <div className="reveal-rule h-px bg-grafit/15" />
                <dt className="t-eyebrow mt-6 text-grafit/45">Fabrica</dt>
                <dd className="mt-2 text-lg">Constanța, România</dd>
                <dd className="t-caption tnum mt-1 text-grafit/50">{site.coords}</dd>
              </div>
              <div>
                <div className="reveal-rule h-px bg-grafit/15" />
                <dd className="t-body mt-6 max-w-xs text-grafit/70">{site.reply}</dd>
              </div>
            </dl>
          </div>
        </Shell>
      </Reveal>
    </section>
  )
}
