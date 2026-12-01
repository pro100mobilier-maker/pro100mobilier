"use client"

import { createElement, useRef, type ReactNode } from "react"

import { dur, ease, gsap, SplitText, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

type SplitHeadingProps = {
  as?: "h1" | "h2" | "h3"
  children: ReactNode
  className?: string
  /** "load" plays at once (heroes). "scroll" waits until the line reaches the reader. */
  trigger?: "load" | "scroll"
  delay?: number
  id?: string
}

/**
 * Headline whose lines rise out of a mask, one after another, like fronts closing on a soft-close rail.
 * Text stays real text: screen readers get the whole sentence, and reduced motion gets it still.
 */
export function SplitHeading({ as = "h2", children, className, trigger = "scroll", delay = 0, id }: SplitHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        let split: SplitText | undefined

        document.fonts.ready.then(() => {
          if (!ref.current) return
          split = SplitText.create(el, {
            type: "lines",
            mask: "lines",
            linesClass: "split-line",
            autoSplit: true,
            onSplit(self) {
              gsap.set(el, { autoAlpha: 1 })
              return gsap.from(self.lines, {
                yPercent: 108,
                duration: dur.slow,
                ease: ease.drawer,
                stagger: 0.09,
                delay,
                scrollTrigger:
                  trigger === "scroll" ? { trigger: el, start: "top 86%", once: true } : undefined,
              })
            },
          })
        })

        return () => split?.revert()
      })
    },
    { scope: ref },
  )

  return createElement(as, { ref, id, className: cn("split-heading", className) }, children)
}
