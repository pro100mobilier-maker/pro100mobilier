"use client"

import { useRef } from "react"
import Image from "next/image"

import { Eyebrow } from "@/components/site/eyebrow"
import { Reveal } from "@/components/site/reveal"
import { Shell } from "@/components/site/shell"
import { SplitHeading } from "@/components/site/split-heading"
import { gsap, useGSAP } from "@/lib/gsap"
import { images, kindLabel } from "@/lib/media"
import { site } from "@/lib/site"

/**
 * The promise, said as a test rather than a claim: judge it after a year.
 * The pantry drawers and their label move at different rates, so the plate feels set on top.
 */
export function PromiseBand() {
  const root = useRef<HTMLElement>(null)
  const photo = useRef<HTMLDivElement>(null)
  const plate = useRef<HTMLParagraphElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        if (!photo.current || !plate.current) return

        const scroll = { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true }
        gsap.set([photo.current, plate.current], { willChange: "transform" })
        gsap.fromTo(photo.current, { yPercent: -10 }, { yPercent: 10, ease: "none", scrollTrigger: scroll })
        gsap.fromTo(plate.current, { yPercent: 40 }, { yPercent: -50, ease: "none", scrollTrigger: scroll })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="bg-cream py-24 md:py-36">
      <Reveal>
        <Shell className="grid items-center gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <Eyebrow index="05">Materialul</Eyebrow>
            <SplitHeading className="t-h2 mt-5">
              O piesă bună se cunoaște <em className="t-em">după un an</em>.
            </SplitHeading>
            <p className="reveal-item t-lede mt-7 text-grafit/75">{site.materials}</p>
            <p className="reveal-item t-body mt-5 max-w-md text-grafit/60">
              De la o comodă până la o casă întreagă, aceeași fabrică și aceeași măsură.
            </p>
          </div>
          <div className="relative md:col-span-6 md:col-start-7">
            <div className="reveal-media relative aspect-[4/5] overflow-hidden bg-greige md:aspect-[5/6]">
              <div ref={photo} className="absolute -inset-[12%]">
                <Image src={images.pantry.src} alt={images.pantry.alt} fill sizes="(min-width: 768px) 40rem, 100vw" className="object-cover" />
              </div>
            </div>
            <p
              ref={plate}
              className="absolute -bottom-6 left-4 bg-cream px-4 py-3 text-grafit shadow-[4px_4px_0_0_#23201D] md:bottom-10 md:-left-10"
            >
              <span className="t-eyebrow block text-teracota">{kindLabel[images.pantry.kind]}</span>
              <span className="t-h3 mt-1 block !text-2xl">{images.pantry.caption}</span>
            </p>
          </div>
        </Shell>
      </Reveal>
    </section>
  )
}
