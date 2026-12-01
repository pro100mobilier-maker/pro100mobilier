"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel"
import { ease, gsap, useGSAP } from "@/lib/gsap"
import { kindLabel, type GalleryImage } from "@/lib/media"

type ImageCarouselProps = {
  images: GalleryImage[]
  label: string
}

/** Swipeable gallery. Embla owns the gesture; GSAP only eases the frame as the slide changes. */
export function ImageCarousel({ images, label }: ImageCarouselProps) {
  const frame = useRef<HTMLDivElement>(null)
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(images.length)
  const active = images[current] ?? images[0]

  useEffect(() => {
    if (!api) return

    const update = () => {
      setCount(api.scrollSnapList().length)
      setCurrent(api.selectedScrollSnap())
    }

    update()
    api.on("select", update)
    api.on("reInit", update)

    return () => {
      api.off("select", update)
      api.off("reInit", update)
    }
  }, [api])

  useGSAP(
    () => {
      if (!frame.current) return
      const caption = frame.current.querySelectorAll<HTMLElement>("figcaption")[current]
      if (caption) gsap.fromTo(caption, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: ease.drawer, delay: 0.15 })
    },
    { scope: frame, dependencies: [current], revertOnUpdate: true },
  )

  return (
    <div>
      <Carousel
        opts={{ loop: images.length > 2, align: "start" }}
        setApi={setApi}
        tabIndex={0}
        aria-label={label}
        className="outline-none"
      >
        <div ref={frame}>
        <CarouselContent className="ml-0">
          {images.map((image) => (
            <CarouselItem key={image.src} className="pl-0">
              <figure className="relative aspect-[4/5] overflow-hidden bg-greige sm:aspect-[16/10]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 72rem, 100vw"
                  className="object-cover"
                />
                <figcaption className="absolute bottom-4 left-4 max-w-[17rem] bg-cream px-4 py-3 text-grafit shadow-[4px_4px_0_0_#23201D] sm:bottom-6 sm:left-6">
                  <span className="t-eyebrow block text-teracota">{kindLabel[image.kind]}</span>
                  <span className="t-h3 mt-1 block !text-[clamp(1.25rem,2vw,1.6rem)]">{image.caption}</span>
                </figcaption>
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>
        </div>
        <CarouselPrevious className="bottom-6 left-auto right-[4.25rem] top-auto hidden h-11 w-11 translate-y-0 rounded-none border-0 bg-cream/90 text-grafit transition-colors hover:bg-teracota hover:text-cream disabled:opacity-40 sm:inline-flex" />
        <CarouselNext className="bottom-6 right-6 top-auto hidden h-11 w-11 translate-y-0 rounded-none border-0 bg-cream/90 text-grafit transition-colors hover:bg-teracota hover:text-cream disabled:opacity-40 sm:inline-flex" />
      </Carousel>
      {/* Counter and a hairline that fills as you move through the set. */}
      <div className="mt-4 flex items-center gap-4">
        <p className="t-caption tnum shrink-0 text-grafit/70" aria-live="polite">
          {String(current + 1).padStart(2, "0")} <span className="text-grafit/35">/ {String(count).padStart(2, "0")}</span>
          {active ? <span className="sr-only"> — {active.caption}</span> : null}
        </p>
        <div className="relative h-px flex-1 bg-grafit/15">
          <div
            className="absolute inset-y-0 left-0 bg-teracota transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ width: `${((current + 1) / Math.max(count, 1)) * 100}%` }}
          />
        </div>
        <p className="t-caption shrink-0 text-grafit/45 sm:hidden">Glisați</p>
      </div>
    </div>
  )
}
