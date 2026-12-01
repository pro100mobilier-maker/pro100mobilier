import { AtelierBand } from "@/components/site/atelier-band"
import { ContactBand } from "@/components/site/contact-band"
import { Eyebrow } from "@/components/site/eyebrow"
import { HomeHero } from "@/components/site/home-hero"
import { ImageCarousel } from "@/components/site/image-carousel"
import { ProcessPin } from "@/components/site/process-pin"
import { PromiseBand } from "@/components/site/promise-band"
import { Reveal } from "@/components/site/reveal"
import { RoomGrid } from "@/components/site/room-grid"
import { Shell } from "@/components/site/shell"
import { SplitHeading } from "@/components/site/split-heading"
import { homeGallery } from "@/lib/media"

/**
 * Homepage, read as one sheet of drawings: numbered sections, one serif voice, one accent.
 * Method, rooms, the factory, the pictures, the material, then the first step.
 */
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ProcessPin />
      <RoomGrid />
      <AtelierBand />

      <section className="bg-cream pb-8 pt-24 md:pt-32" aria-labelledby="imagini-titlu">
        <Shell>
          <Reveal>
            <div className="mb-10 grid gap-6 md:mb-14 md:grid-cols-12 md:items-end">
              <div className="md:col-span-7">
                <Eyebrow index="04">Imagini</Eyebrow>
                <SplitHeading id="imagini-titlu" className="t-h2 mt-5">
                  Lucrări, direcții și <em className="t-em">viziuni</em>.
                </SplitHeading>
              </div>
              <p className="reveal-item t-body text-grafit/70 md:col-span-4 md:col-start-9">
                O lucrare este o piesă făcută. O direcție este un studiu. O viziune este imaginea de la care se poate porni,
                oricare ar fi ea.
              </p>
            </div>
            <div className="reveal-item">
              <ImageCarousel images={homeGallery} label="Selecție de mobilier Pro100" />
            </div>
          </Reveal>
        </Shell>
      </section>

      <PromiseBand />
      <ContactBand />
    </>
  )
}
