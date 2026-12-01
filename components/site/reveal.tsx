"use client"

import { useRef, type ReactNode } from "react"

import { dur, ease, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

/**
 * Brings marked children in as they enter.
 * `.reveal-item` rises a short distance. `.reveal-media` opens upward from the bottom edge,
 * like a front lifted on its hinge, while the photograph inside settles from a slight zoom.
 * `.reveal-rule` draws a hairline from the left. Reduced motion leaves everything in place.
 */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray<HTMLElement>(".reveal-item")
        gsap.set(items, { autoAlpha: 0, y: 28 })
        ScrollTrigger.batch(items, {
          start: "top 90%",
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: dur.base,
              stagger: 0.08,
              ease: ease.drawer,
              overwrite: true,
            })
          },
        })

        gsap.utils.toArray<HTMLElement>(".reveal-media").forEach((frame) => {
          const img = frame.querySelector("img")
          const tl = gsap.timeline({ scrollTrigger: { trigger: frame, start: "top 88%", once: true } })
          tl.fromTo(
            frame,
            { clipPath: "inset(18% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: dur.slow, ease: ease.hinge },
          )
          if (img) tl.fromTo(img, { scale: 1.12 }, { scale: 1, duration: dur.slow + 0.4, ease: ease.drawer }, 0)
        })

        gsap.utils.toArray<HTMLElement>(".reveal-rule").forEach((rule) => {
          gsap.fromTo(
            rule,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              duration: dur.slow,
              ease: ease.drawer,
              scrollTrigger: { trigger: rule, start: "top 92%", once: true },
            },
          )
        })
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className={cn(className)}>
      {children}
    </div>
  )
}
