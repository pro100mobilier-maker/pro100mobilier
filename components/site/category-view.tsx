import Image from "next/image"
import Link from "next/link"

import { ContactBand } from "@/components/site/contact-band"
import { Eyebrow } from "@/components/site/eyebrow"
import { ImageCarousel } from "@/components/site/image-carousel"
import { PageHero } from "@/components/site/page-hero"
import { Reveal } from "@/components/site/reveal"
import { Shell } from "@/components/site/shell"
import { SplitHeading } from "@/components/site/split-heading"
import { rooms, type Room } from "@/lib/media"
import { site, workflow } from "@/lib/site"

/** Shared room page. The words and the pictures change; the order does not. */
export function CategoryView({ room }: { room: Room }) {
  const others = rooms.filter((item) => item.slug !== room.slug)

  return (
    <>
      <PageHero eyebrow="Mobilier personalizat" title={room.title} em="la comandă" lede={room.lede} image={room.hero} />

      <section className="bg-cream py-24 md:py-32">
        <Reveal>
          <Shell className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <Eyebrow index="01">{room.nav}</Eyebrow>
              <p className="reveal-item t-h3 mt-5 max-w-xs">{room.card}</p>
            </div>
            <div className="grid gap-8 md:col-span-7 md:col-start-6 md:grid-cols-2">
              {room.body.map((paragraph) => (
                <p key={paragraph} className="reveal-item t-body text-grafit/75">
                  {paragraph}
                </p>
              ))}
            </div>
          </Shell>
        </Reveal>
      </section>

      <section className="cv-auto bg-cream pb-24 md:pb-32" aria-label={`Imagini: ${room.nav}`}>
        <Shell>
          <ImageCarousel images={room.gallery} label={`Imagini pentru ${room.nav}`} />
        </Shell>
      </section>

      {/* The route, repeated quietly on every room: two ends at the client, the middle in Constanța. */}
      <section className="border-y border-grafit/10 bg-greige/35">
        <Reveal>
          <Shell className="grid gap-12 py-20 md:grid-cols-12 md:py-24">
            <div className="md:col-span-5">
              <Eyebrow index="02">Materialul</Eyebrow>
              <SplitHeading className="t-h2 mt-5 !text-[clamp(1.9rem,3.6vw,2.9rem)]">
                O piesă bună se cunoaște <em className="t-em">după un an</em>.
              </SplitHeading>
              <p className="reveal-item t-body mt-6 max-w-md text-grafit/70">{site.materials}</p>
            </div>
            <ol className="md:col-span-6 md:col-start-7 md:self-end">
              {workflow.map((row, i) => (
                <li key={row.step} className="reveal-item">
                  <div className="reveal-rule h-px bg-grafit/15" />
                  <div className="grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-4">
                    <span className="t-eyebrow tnum text-grafit/40">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-base font-medium">{row.step}</span>
                    <span className={row.place.includes("Constanța") ? "t-caption text-teracota" : "t-caption text-grafit/50"}>
                      {row.place}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </Shell>
        </Reveal>
      </section>

      <section className="bg-cream py-20 md:py-24">
        <Reveal>
          <Shell>
            <div className="flex items-end justify-between gap-6">
              <Eyebrow>Și celelalte camere</Eyebrow>
              <Link href="/mobilier-personalizat" className="u-link t-caption shrink-0 text-grafit/70 hover:text-teracota">
                Proiecte mari →
              </Link>
            </div>
            <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-4">
              {others.map((item) => (
                <li key={item.slug} className="reveal-item">
                  <Link href={item.href} className="group block">
                    <div className="media-zoom relative aspect-[4/5] overflow-hidden bg-greige">
                      <Image src={item.hero.src} alt="" fill sizes="(min-width: 768px) 18vw, 50vw" className="object-cover" />
                    </div>
                    <p className="mt-3 flex items-baseline justify-between gap-2">
                      <span className="t-h3 !text-xl transition-colors group-hover:text-teracota">{item.nav}</span>
                      <span aria-hidden="true" className="text-grafit/40 transition-transform duration-500 group-hover:translate-x-1 group-hover:text-teracota">
                        →
                      </span>
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </Shell>
        </Reveal>
      </section>

      <ContactBand />
    </>
  )
}
