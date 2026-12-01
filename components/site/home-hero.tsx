"use client"

import { useRef } from "react"
import Image from "next/image"

import { ContactActions } from "@/components/site/contact-actions"
import { Shell } from "@/components/site/shell"
import { SplitHeading } from "@/components/site/split-heading"
import { dur, ease, gsap, useGSAP } from "@/lib/gsap"
import { images, kindLabel } from "@/lib/media"
import { site } from "@/lib/site"

const SLATS = 9

/**
 * First screen. The photograph opens behind fluted slats, the same rhythm as the riflaj
 * in the work and the shelf inside the logo. On the way out the kitchen drifts, the copy
 * lifts away, and a cream sheet rises so the next section does not cut in.
 */
export function HomeHero() {
  const root = useRef<HTMLElement>(null)
  const photo = useRef<HTMLDivElement>(null)
  const sheet = useRef<HTMLDivElement>(null)
  const copy = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({ defaults: { ease: ease.drawer }, delay: 0.55 })
        timeline
          .from(".hero-mark", { autoAlpha: 0, y: 14, duration: dur.base })
          .from(".hero-mark .eyebrow-rule", { scaleX: 0, duration: dur.slow }, "<")
          .from(".hero-fade", { autoAlpha: 0, y: 22, duration: dur.base, stagger: 0.1 }, "-=0.2")
          .from(".hero-plate", { autoAlpha: 0, x: 16, duration: dur.base }, "<0.1")

        if (photo.current) {
          gsap.fromTo(photo.current, { scale: 1.12 }, { scale: 1.04, duration: 2.4, ease: ease.drawer })
        }
      })

      // Phones get a lighter drift, transform only, so the first screen still feels alive.
      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        if (!copy.current) return
        gsap.to(copy.current, {
          yPercent: -10,
          autoAlpha: 0.2,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "30% top", end: "bottom top", scrub: true },
        })
      })

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        if (!photo.current || !sheet.current || !copy.current) return

        gsap.set(sheet.current, { y: 0, yPercent: 100 })
        gsap.set(photo.current, { willChange: "transform" })

        const scroll = { trigger: root.current, start: "top top", end: "bottom top", scrub: true }

        gsap.to(photo.current, { yPercent: 12, ease: "none", scrollTrigger: scroll })
        gsap.to(copy.current, {
          yPercent: -18,
          autoAlpha: 0,
          ease: "none",
          scrollTrigger: { ...scroll, end: "70% top" },
        })
        gsap.to(sheet.current, {
          yPercent: 0,
          ease: "none",
          scrollTrigger: { ...scroll, start: "55% top" },
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="relative h-[100svh] min-h-[38rem] overflow-hidden bg-grafit text-cream">
      <div ref={photo} className="absolute -inset-[8%]">
        <Image
          src={images.livingTv.src}
          alt={images.livingTv.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Fluted reveal. Pure CSS, so it runs before hydration and never holds the photo back. */}
      <div aria-hidden="true" className="hero-slats pointer-events-none absolute inset-0 z-[3] flex">
        {Array.from({ length: SLATS }, (_, i) => (
          <span key={i} style={{ ["--i" as string]: i }} className="h-full flex-1 bg-grafit" />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-grafit/95 via-grafit/45 to-grafit/25 md:from-grafit/90 md:via-grafit/30 md:to-grafit/20" />
      <div ref={sheet} className="hero-sheet pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[46%] bg-cream" />

      <Shell className="relative z-10 flex h-full flex-col justify-end pb-24 md:pb-16">
        <div ref={copy} className="grid items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-9 lg:col-span-8">
            <p className="hero-mark t-eyebrow flex items-center gap-3 text-greige">
              <span>Mobilier la comandă</span>
              <span aria-hidden="true" className="eyebrow-rule h-px w-8 origin-left bg-current opacity-60" />
              <span>Constanța</span>
            </p>
            <SplitHeading as="h1" trigger="load" delay={0.75} className="t-display mt-6 max-w-[9ch] !text-[clamp(3rem,13vw,6.25rem)] md:max-w-[14ch] md:!text-[clamp(3rem,8.2vw,6.25rem)]">
              Din casă, facem <em className="t-em">acasă</em>.
            </SplitHeading>
            <p className="hero-fade t-lede mt-7 text-cream/80">{site.lede}</p>
            {/* Phones already carry both actions in the fixed bar; repeating them here would crowd the photo. */}
            <ContactActions size="lg" tone="dark" className="hero-fade mt-9 hidden md:flex" />
          </div>

          {/* Drawing-sheet plate: what the picture is, and where the work is made. */}
          <dl className="hero-plate t-caption hidden border-l border-cream/25 pl-5 text-cream/70 md:col-span-3 md:block lg:col-start-10">
            <dt className="t-eyebrow text-greige">Fig. 01</dt>
            <dd className="mt-2 text-cream">
              {images.livingTv.caption}
              <span className="text-cream/55"> · {kindLabel[images.livingTv.kind].toLowerCase()}</span>
            </dd>
            <dt className="t-eyebrow mt-5 text-greige">Atelier</dt>
            <dd className="tnum mt-2">{site.coords}</dd>
          </dl>
        </div>
      </Shell>

      {/* Scroll cue: a single line that keeps measuring downward. */}
      <div aria-hidden="true" className="hero-fade absolute bottom-6 right-4 z-10 hidden items-center gap-3 md:right-6 md:flex">
        <span className="t-eyebrow text-cream/60">Derulați</span>
        <span className="relative h-10 w-px overflow-hidden bg-cream/20">
          <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-cream" />
        </span>
      </div>
    </section>
  )
}
