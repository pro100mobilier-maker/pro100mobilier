"use client"

import { useRef } from "react"

import { ParallaxMedia } from "@/components/site/parallax-media"
import { Shell } from "@/components/site/shell"
import { SplitHeading } from "@/components/site/split-heading"
import { dur, ease, gsap, useGSAP } from "@/lib/gsap"
import { kindLabel, type GalleryImage } from "@/lib/media"
import { site } from "@/lib/site"

type PageHeroProps = {
  eyebrow: string
  title: string
  /** One word of the title set in italic. Must appear in `title` exactly once. */
  em?: string
  lede: string
  image: GalleryImage
}

/** Shorter hero for inner pages. Same drift as the homepage, a smaller entrance. */
export function PageHero({ eyebrow, title, em, lede, image }: PageHeroProps) {
  const [before, after] = em && title.includes(em) ? title.split(em) : [title, undefined]

  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".page-hero-fade", { autoAlpha: 0, y: 20, duration: dur.base, ease: ease.drawer, stagger: 0.1, delay: 0.35 })
        gsap.from(".page-hero-media", { clipPath: "inset(0% 0% 100% 0%)", duration: dur.slow, ease: ease.hinge })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="relative h-[72svh] min-h-[30rem] bg-grafit text-cream md:h-[82svh]">
      <ParallaxMedia image={image} priority sizes="100vw" className="page-hero-media absolute inset-0 h-full w-full" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-grafit/90 via-grafit/30 to-grafit/20" />
      <Shell className="relative z-10 flex h-full flex-col justify-end pb-14 md:pb-16">
        <div className="grid items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-9">
            <p className="page-hero-fade t-eyebrow flex items-center gap-3 text-greige">
              <span>{eyebrow}</span>
              <span aria-hidden="true" className="h-px w-8 bg-current opacity-60" />
              <span>Constanța</span>
            </p>
            <SplitHeading as="h1" trigger="load" delay={0.25} className="t-display mt-5 max-w-[16ch] !text-[clamp(2.6rem,11vw,5.25rem)] md:!text-[clamp(2.6rem,6.5vw,5.25rem)]">
              {before}
              {after !== undefined ? (
                <>
                  <em className="t-em">{em}</em>
                  {after}
                </>
              ) : null}
            </SplitHeading>
            <p className="page-hero-fade t-lede mt-6 text-cream/80">{lede}</p>
          </div>
          <dl className="page-hero-fade t-caption hidden border-l border-cream/25 pl-5 text-cream/70 md:col-span-3 md:block">
            <dt className="t-eyebrow text-greige">{kindLabel[image.kind]}</dt>
            <dd className="mt-2 text-cream">{image.caption}</dd>
            <dt className="t-eyebrow mt-5 text-greige">Atelier</dt>
            <dd className="tnum mt-2">{site.coords}</dd>
          </dl>
        </div>
      </Shell>
    </section>
  )
}
