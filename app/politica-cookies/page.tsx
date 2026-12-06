import type { Metadata } from "next"
import type { ReactNode } from "react"

import { CookieSettingsLink } from "@/components/site/cookie-banner"
import { Eyebrow } from "@/components/site/eyebrow"
import { LeadLink } from "@/components/site/lead-link"
import { Shell } from "@/components/site/shell"
import { GTM_ID } from "@/lib/gtm"
import { company, site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Politica de cookies",
  description: "Ce cookie-uri folosește site-ul Pro100 Mobilier, de ce, și cum vă puteți schimba alegerea.",
}

const updated = "6 decembrie 2026"

function Block({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-grafit/10 py-10 md:grid-cols-12">
      <p className="t-eyebrow text-teracota md:col-span-3">{n}</p>
      <div className="min-w-0 md:col-span-8">
        <h2 className="t-h3">{title}</h2>
        <div className="t-body mt-4 space-y-4 text-grafit/75">{children}</div>
      </div>
    </section>
  )
}

/** Plain policy page. Set like a technical sheet: numbered blocks, one table, no decoration. */
export default function PoliticaCookiesPage() {
  return (
    <div className="bg-cream pb-28 pt-32 md:pt-40">
      <Shell>
        <Eyebrow>Informații legale</Eyebrow>
        <h1 className="t-display mt-6 max-w-[14ch] !text-[clamp(2.4rem,6vw,4.5rem)]">
          Politica de <em className="t-em">cookies</em>
        </h1>
        <p className="t-caption mt-6 text-grafit/55">Actualizată la {updated}</p>

        <div className="mt-14">
          <Block n="01" title="Ce sunt cookie-urile">
            <p>
              Cookie-urile și tehnologiile asemănătoare, precum stocarea locală a browserului, sunt fișiere mici păstrate pe
              dispozitivul dumneavoastră. Unele sunt necesare ca un site să funcționeze. Altele ajută la înțelegerea modului
              în care este folosit.
            </p>
          </Block>

          <Block n="02" title="Ce folosim">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[32rem] text-left text-sm">
                <thead className="t-eyebrow text-grafit/50">
                  <tr className="border-b border-grafit/15">
                    <th className="py-3 pr-4 font-medium">Nume</th>
                    <th className="py-3 pr-4 font-medium">Categorie</th>
                    <th className="py-3 pr-4 font-medium">Scop</th>
                    <th className="py-3 font-medium">Durată</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-grafit/10 align-top">
                    <td className="t-caption py-3 pr-4 text-grafit">pro100-consimtamant</td>
                    <td className="py-3 pr-4">Necesar</td>
                    <td className="py-3 pr-4">Păstrează alegerea făcută în fereastra de cookies.</td>
                    <td className="py-3">12 luni</td>
                  </tr>
                  <tr className="border-b border-grafit/10 align-top">
                    <td className="t-caption py-3 pr-4 text-grafit">_ga, _ga_*</td>
                    <td className="py-3 pr-4">Statistici</td>
                    <td className="py-3 pr-4">
                      Măsoară paginile vizitate, prin Google Analytics, încărcat de Google Tag Manager. Se scriu doar după
                      acordul pentru statistici.
                    </td>
                    <td className="py-3">până la 2 ani</td>
                  </tr>
                  <tr className="align-top">
                    <td className="t-caption py-3 pr-4 text-grafit">_gcl_au</td>
                    <td className="py-3 pr-4">Marketing</td>
                    <td className="py-3 pr-4">
                      Leagă un click pe o reclamă Google de o acțiune pe site. Se scrie doar după acordul pentru marketing.
                    </td>
                    <td className="py-3">90 de zile</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Block>

          <Block n="03" title="Servicii externe">
            <p>
              Butonul WhatsApp deschide aplicația sau site-ul WhatsApp. De acolo, se aplică politica WhatsApp. Pe acest site
              nu încărcăm scripturi WhatsApp sau Facebook.
            </p>
            <p>
              Încărcăm Google Tag Manager, containerul {GTM_ID}. Prin el pot rula Google Analytics și Google Ads.
              Cookie-urile de statistică și de marketing se scriu doar după alegerea corespunzătoare. Înainte de acord,
              Google poate primi un semnal fără cookie, ca reclamele să poată fi măsurate.
            </p>
            <p>
              Politica Google:{" "}
              <a
                href="https://policies.google.com/privacy"
                className="u-link text-grafit"
                target="_blank"
                rel="noopener noreferrer"
              >
                policies.google.com/privacy
              </a>.
            </p>
          </Block>

          <Block n="04" title="Cum vă schimbați alegerea">
            <p>Puteți reveni oricând asupra alegerii. Puteți șterge și datele site-ului din setările browserului.</p>
            <p>
              <CookieSettingsLink className="font-medium text-teracota" />
            </p>
          </Block>

          <Block n="05" title="Cine răspunde">
            <p>
              Site-ul este operat de {company.name}, cu sediul social în {company.address}. CUI {company.cui}, Nr. Reg. Com.{" "}
              {company.regCom}. Reprezentant: {company.representative}.
            </p>
            <p>
              Pentru întrebări:{" "}
              <LeadLink href={site.emailHref} method="email" className="u-link text-grafit">
                {site.email}
              </LeadLink>{" "}
              sau{" "}
              <LeadLink href={site.phoneHref} method="phone" className="u-link text-grafit">
                {site.phoneDisplay}
              </LeadLink>.
            </p>
          </Block>
        </div>
      </Shell>
    </div>
  )
}
