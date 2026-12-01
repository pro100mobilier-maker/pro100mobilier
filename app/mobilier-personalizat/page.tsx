import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { ContactBand } from "@/components/site/contact-band"
import { ImageCarousel } from "@/components/site/image-carousel"
import { Eyebrow } from "@/components/site/eyebrow"
import { PageHero } from "@/components/site/page-hero"
import { Reveal } from "@/components/site/reveal"
import { Shell } from "@/components/site/shell"
import { SplitHeading } from "@/components/site/split-heading"
import { images, overviewGallery, rooms } from "@/lib/media"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Mobilier personalizat",
  description:
    "Mobilier complet la comandă pentru o casă întreagă sau un proiect mare. O măsurătoare, fabrica din Constanța, un montaj.",
}

/** Parent of the rooms: one commission, several spaces, one workshop. */
export default function MobilierPersonalizatPage() {
  return (
    <>
      <PageHero
        eyebrow="Proiecte mari"
        title="Mobilier complet la comandă"
        em="complet"
        lede="O casă întreagă sau un proiect mare. O măsurătoare, un atelier, un montaj."
        image={images.livingLibrary}
      />

      <section className="bg-cream py-24 md:py-32">
        <Reveal>
          <Shell className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <Eyebrow index="01">O singură măsură</Eyebrow>
              <SplitHeading className="t-h2 mt-5">
                Lemnul, culoarea și înălțimea se <em className="t-em">potrivesc</em>.
              </SplitHeading>
            </div>
            <div className="grid gap-8 md:col-span-6 md:col-start-7 md:self-end">
              <p className="reveal-item t-body text-grafit/75">
                Când bucătăria, livingul și dormitorul se fac împreună, nu le adunăm din cataloage diferite. Același front
                trece dintr-o cameră în alta.
              </p>
              <p className="reveal-item t-body text-grafit/75">
                Proiectele mari încep la fel ca cele mici: cu o imagine. Diferența este că le ținem pe toate în aceeași
                fabrică, din Constanța, până la montaj. {site.materials}
              </p>
            </div>
          </Shell>
        </Reveal>
      </section>

      <section className="cv-auto bg-cream pb-8" aria-label="Imagini pentru proiecte mari">
        <Shell>
          <ImageCarousel images={overviewGallery} label="Imagini pentru mobilier complet" />
        </Shell>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <Reveal>
          <Shell>
            <Eyebrow index="02">Camerele din proiect</Eyebrow>
            <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {rooms.map((room, i) => (
                <li key={room.slug} className="reveal-item">
                  <Link href={room.href} className="group block">
                    <div className="media-zoom relative aspect-[4/3] overflow-hidden bg-greige">
                      <Image src={room.hero.src} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover" />
                    </div>
                    <div className="mt-5 grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-3 border-t border-grafit/10 pt-4">
                      <span className="t-eyebrow tnum text-grafit/40">{String(i + 1).padStart(2, "0")}</span>
                      <span>
                        <span className="t-h3 block transition-colors group-hover:text-teracota">{room.nav}</span>
                        <span className="t-body mt-1 block text-sm text-grafit/65">{room.card}</span>
                      </span>
                      <span aria-hidden="true" className="text-grafit/40 transition-transform duration-500 group-hover:translate-x-1 group-hover:text-teracota">
                        →
                      </span>
                    </div>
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
