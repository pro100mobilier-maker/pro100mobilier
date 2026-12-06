import Image from "next/image"
import Link from "next/link"

import { CookieSettingsLink } from "@/components/site/cookie-banner"
import { LeadLink } from "@/components/site/lead-link"
import { Shell } from "@/components/site/shell"
import { rooms } from "@/lib/media"
import { company, logos, site } from "@/lib/site"

/**
 * Quiet index of the site, on the same grafit as the closing band.
 * Signed at the bottom the way a drawing is: place, coordinates, year.
 */
export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="cv-auto bg-grafit pb-14 text-cream md:pb-0">
      <div className="border-t border-cream/10">
        <Shell className="grid gap-12 py-16 md:grid-cols-2 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Image src={logos.fullWhite} alt="Pro100 Mobilier" width={180} height={120} unoptimized className="h-20 w-auto" />
            <p className="mt-8 max-w-xs font-display text-2xl font-[360] italic leading-snug text-cream/85">{site.subhead}</p>
          </div>

          <nav aria-label="Subsol" className="grid grid-cols-2 gap-10 lg:col-span-5 lg:col-start-6">
            <div>
              <h2 className="t-eyebrow text-greige/70">Navigare</h2>
              <ul className="mt-5 space-y-3 text-sm">
                {[
                  { href: "/", label: "Acasă" },
                  { href: "/mobilier-personalizat", label: "Mobilier personalizat" },
                  { href: "/despre-noi", label: "Despre noi" },
                  { href: "/contact", label: "Contact" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="u-link text-cream/80 hover:text-cream">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="t-eyebrow text-greige/70">Camere</h2>
              <ul className="mt-5 space-y-3 text-sm">
                {rooms.map((room) => (
                  <li key={room.slug}>
                    <Link href={room.href} className="u-link text-cream/80 hover:text-cream">
                      {room.nav}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="t-eyebrow text-greige/70">Fabrică</h2>
            <ul className="mt-5 space-y-3 text-sm text-cream/80">
              <li>
                <LeadLink href={site.phoneHref} method="phone" className="u-link tnum font-display text-2xl text-cream">
                  {site.phoneDisplay}
                </LeadLink>
              </li>
              <li>
                <LeadLink href={site.emailHref} method="email" className="u-link hover:text-cream">
                  {site.email}
                </LeadLink>
              </li>
              <li>{site.location}</li>
            </ul>
          </div>
        </Shell>
      </div>

      {/* Company identification. Plain and complete, the way it appears on an invoice. */}
      <div className="border-t border-cream/10">
        <Shell className="t-caption grid gap-6 py-8 text-cream/55 md:grid-cols-12">
          <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4 md:col-span-9">
            <div>
              <dt className="text-cream/35">Firma</dt>
              <dd className="mt-1 text-cream/70">{company.name}</dd>
            </div>
            <div>
              <dt className="text-cream/35">Sediu social</dt>
              <dd className="mt-1 text-cream/70">{company.address}</dd>
            </div>
            <div>
              <dt className="text-cream/35">CUI</dt>
              <dd className="mt-1 text-cream/70">{company.cui}</dd>
            </div>
            <div>
              <dt className="text-cream/35">Nr. Reg. Com.</dt>
              <dd className="mt-1 text-cream/70">{company.regCom}</dd>
            </div>
          </dl>
          <ul className="flex flex-col gap-2 md:col-span-3 md:items-end">
            <li>
              <Link href="/politica-cookies" className="u-link hover:text-cream">
                Politica de cookies
              </Link>
            </li>
            <li>
              <CookieSettingsLink className="hover:text-cream" />
            </li>
            <li>
              <a href="https://anpc.ro/" target="_blank" rel="noopener noreferrer" className="u-link hover:text-cream">
                ANPC
              </a>
            </li>
          </ul>
        </Shell>
      </div>

      <div className="border-t border-cream/10">
        <Shell className="t-caption flex flex-col gap-2 py-6 text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Pro100 Mobilier · Confort și calitate</p>
          <p className="flex items-center gap-3">
            <span aria-hidden="true" className="slats inline-block h-3 w-4 text-teracota opacity-80" />
            {site.origin} · {site.coords}
          </p>
        </Shell>
      </div>
    </footer>
  )
}
