import type { Metadata } from "next"
import Image from "next/image"

import { ContactBand } from "@/components/site/contact-band"
import { Eyebrow } from "@/components/site/eyebrow"
import { PageHero } from "@/components/site/page-hero"
import { Reveal } from "@/components/site/reveal"
import { Shell } from "@/components/site/shell"
import { SplitHeading } from "@/components/site/split-heading"
import { images } from "@/lib/media"
import { logos, site, workflow } from "@/lib/site"

export const metadata: Metadata = {
  title: "Despre noi",
  description:
    "Pro100 Mobilier lucrează din fabrica din Constanța. De la imaginea dumneavoastră, chiar și una făcută cu inteligență artificială, până la montaj.",
}

/** The factory and the method. The logo story sits here: the 1 is a shelf. */
export default function DespreNoiPage() {
  return (
    <>
      <PageHero eyebrow="Despre noi" title={site.subhead} em="acasă" lede={site.lede} image={images.kitchenInstalled} />

      <section className="bg-cream py-24 md:py-32">
        <Reveal>
          <Shell className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <Eyebrow index="01">Fabrica</Eyebrow>
              <SplitHeading className="t-h2 mt-5">
                Aici se taie, se cantuiește și se <em className="t-em">probează</em>.
              </SplitHeading>
            </div>
            <div className="grid gap-8 md:col-span-6 md:col-start-7 md:self-end">
              <p className="reveal-item t-lede text-grafit/80">
                Pro100 Mobilier lucrează din fabrica din Constanța. Fiecare piesă se pregătește aici, apoi se montează la
                dumneavoastră.
              </p>
              <p className="reveal-item t-body text-grafit/70">
                Primim o imagine. Poate fi o fotografie a unui colț de cameră, o schiță pe hârtie sau o imagine făcută cu
                inteligență artificială. Nu ne trebuie un proiect gata. Ne trebuie direcția.
              </p>
              <p className="reveal-item t-body text-grafit/70">
                De acolo măsurăm spațiul real. Alegem materialul la nivelul proiectului: esență, cant, balama, front. Dacă
                bugetul cere o cale mai simplă, o spunem și o ținem. Ce nu facem este să tăiem din ceea ce se vede abia
                după un an.
              </p>
            </div>
          </Shell>
        </Reveal>
      </section>

      {/* Logo story. Told as a fact about the mark, so the reader connects it to the work alone. */}
      <section className="relative overflow-hidden bg-grafit text-cream">
        <div aria-hidden="true" className="slats pointer-events-none absolute inset-y-0 right-0 w-2/5 text-cream opacity-[0.04]" />
        <Reveal>
          <Shell className="relative grid items-center gap-14 py-24 md:grid-cols-12 md:py-32">
            <div className="reveal-item md:col-span-5">
              <Image src={logos.symbolWhite} alt="Semnul Pro100: cifra 1 desenată ca un raft" width={320} height={200} unoptimized className="h-28 w-auto md:h-40" />
              <p className="t-caption mt-6 text-cream/45">Semnul Pro100, la scară mare.</p>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <Eyebrow index="02" tone="light">
                Semnul
              </Eyebrow>
              <SplitHeading className="t-h2 mt-5">
                Cifra 1 din logo este un <em className="t-em text-[#E2B49C]">raft</em>.
              </SplitHeading>
              <p className="reveal-item t-lede mt-7 text-cream/70">
                Îngust, cu polițe la aceeași înălțime cu literele de lângă el. Înainte ca o piesă să plece din fabrică, o
                verificăm la fel: se deschide ușor, stă drept, se potrivește camerei.
              </p>
            </div>
          </Shell>
        </Reveal>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <Reveal>
          <Shell className="grid items-center gap-14 md:grid-cols-12">
            <div className="reveal-media relative aspect-[4/5] overflow-hidden bg-greige md:col-span-6">
              <Image src={images.livingLibrary.src} alt={images.livingLibrary.alt} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="md:col-span-5 md:col-start-8">
              <Eyebrow index="03">Imaginea</Eyebrow>
              <SplitHeading className="t-h2 mt-5">
                Imaginea dumneavoastră, <em className="t-em">lemnul</em> nostru.
              </SplitHeading>
              <p className="reveal-item t-body mt-6 text-grafit/75">
                Lucrăm din imaginile oamenilor, inclusiv din cele făcute cu inteligență artificială, și le transformăm în
                mobilier. Direcțiile de pe site arată de unde se poate porni. Lucrările sunt piesele care au ajuns în casă.
              </p>
              <ol className="mt-10">
                {workflow.map((row, i) => (
                  <li key={row.step} className="reveal-item">
                    <div className="reveal-rule h-px bg-grafit/15" />
                    <div className="grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-3.5">
                      <span className="t-eyebrow tnum text-grafit/40">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-[0.95rem] font-medium">{row.step}</span>
                      <span className={row.place.includes("Constanța") ? "t-caption text-teracota" : "t-caption text-grafit/50"}>
                        {row.place}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Shell>
        </Reveal>
      </section>

      <ContactBand />
    </>
  )
}
