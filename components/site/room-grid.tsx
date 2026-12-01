"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"

import { Eyebrow } from "@/components/site/eyebrow"
import { Shell } from "@/components/site/shell"
import { SplitHeading } from "@/components/site/split-heading"
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap"
import { images, kindLabel, rooms } from "@/lib/media"

const cards = [
  {
    href: "/mobilier-personalizat",
    name: "Mobilier complet",
    line: "Toată casa, din aceeași fabrică.",
    image: images.livingLibrary,
  },
  ...rooms.map((room) => ({
    href: room.href,
    name: room.nav,
    line: room.card,
    image: room.hero,
  })),
]

/**
 * Homepage showroom. Vertical scroll drives the row sideways, and each
 * photograph drifts inside its frame. Reduced motion keeps a plain grid.
 */
export function RoomGrid() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const pin = root.current?.querySelector<HTMLElement>(".showroom-pin")
        const track = root.current?.querySelector<HTMLElement>(".showroom-track")
        const windowEl = root.current?.querySelector<HTMLElement>(".showroom-window")
        if (!pin || !track || !windowEl) return

        const scrollTween = gsap.to(track, {
          x: () => -(track.scrollWidth - windowEl.clientWidth),
          ease: "none",
          scrollTrigger: {
            trigger: pin,
            pin: true,
            scrub: 0.6,
            start: "top top",
            end: () => "+=" + Math.max(track.scrollWidth - windowEl.clientWidth, 1),
            invalidateOnRefresh: true,
          },
        })

        gsap.utils.toArray<HTMLElement>(".showroom-card").forEach((card) => {
          const photo = card.querySelector<HTMLElement>(".showroom-photo")
          if (!photo) return

          gsap.fromTo(
            photo,
            { yPercent: -7 },
            {
              yPercent: 7,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                containerAnimation: scrollTween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          )
        })

        const refresh = () => ScrollTrigger.refresh()
        window.addEventListener("load", refresh)
        return () => window.removeEventListener("load", refresh)
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="bg-cream">
      <div className="showroom-pin">
        <Shell className="pt-16 md:pt-24">
          <div className="flex items-end justify-between gap-8">
            <div>
              <Eyebrow index="02">Camerele</Eyebrow>
              <SplitHeading className="t-h2 mt-5 max-w-2xl">
                Tot ce ține o casă, făcut <em className="t-em">pe măsură</em>.
              </SplitHeading>
            </div>
            <p className="t-caption tnum hidden shrink-0 pb-2 text-grafit/50 md:block">
              {String(cards.length).padStart(2, "0")} încăperi
            </p>
          </div>
        </Shell>

        <div className="showroom-window mt-10 overflow-hidden pb-16 md:pb-10">
          {/* Phones: a swipe row, the next room peeking in at the edge. Desktop: driven by scroll. */}
          <ul className="showroom-track flex gap-3 overflow-x-auto px-4 md:gap-6 md:px-6">
            {cards.map((card, index) => (
              <li key={card.href} className="w-[82vw] max-w-[26rem] shrink-0 md:w-auto md:max-w-none">
                <Link href={card.href} className="showroom-card group relative block aspect-[4/5] h-full overflow-hidden bg-greige">
                  <div className="showroom-photo media-zoom absolute -inset-[12%]">
                    <Image
                      src={card.image.src}
                      alt={card.image.alt}
                      fill
                      sizes="(min-width: 768px) 26rem, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <span className="absolute inset-0 bg-gradient-to-t from-grafit/85 via-grafit/10 to-transparent transition-opacity duration-700 group-hover:opacity-90" />
                  <span className="t-eyebrow tnum absolute left-5 top-5 text-cream/80 md:left-6 md:top-6">
                    {String(index + 1).padStart(2, "0")}
                    <span className="text-cream/45"> / {String(cards.length).padStart(2, "0")}</span>
                  </span>
                  <span className="absolute inset-x-0 bottom-0 p-5 text-cream md:p-6">
                    <span className="t-eyebrow text-greige">{kindLabel[card.image.kind]}</span>
                    <span className="t-h3 mt-2 block !text-[clamp(1.9rem,3vw,2.5rem)]">{card.name}</span>
                    <span className="mt-3 flex items-end justify-between gap-4">
                      <span className="block max-w-[16rem] text-sm leading-relaxed text-cream/80">{card.line}</span>
                      <span
                        aria-hidden="true"
                        className="grid h-9 w-9 shrink-0 place-items-center border border-cream/40 text-base transition-all duration-500 group-hover:border-cream group-hover:bg-cream group-hover:text-grafit"
                      >
                        →
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
