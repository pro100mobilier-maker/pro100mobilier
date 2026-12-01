"use client"

import { useRef } from "react"
import Image from "next/image"

import { gsap, useGSAP } from "@/lib/gsap"
import type { GalleryImage } from "@/lib/media"
import { cn } from "@/lib/utils"

type ParallaxMediaProps = {
  image: GalleryImage
  sizes: string
  priority?: boolean
  className?: string
}

/**
 * Photo frame that drifts on scroll.
 * Movement is a transform only, and only on a wide screen without reduced motion.
 */
export function ParallaxMedia({ image, sizes, priority = false, className }: ParallaxMediaProps) {
  const root = useRef<HTMLDivElement>(null)
  const layer = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        if (!layer.current) return

        gsap.set(layer.current, { willChange: "transform" })
        gsap.fromTo(
          layer.current,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        )
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className={cn("relative overflow-hidden bg-greige", className)}>
      <div ref={layer} className="absolute -inset-[8%]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      </div>
    </div>
  )
}
