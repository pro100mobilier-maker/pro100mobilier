"use client"

import { useRef } from "react"
import Image from "next/image"

import { Eyebrow } from "@/components/site/eyebrow"
import { KitchenPlan } from "@/components/site/kitchen-plan"
import { Shell } from "@/components/site/shell"
import { SplitHeading } from "@/components/site/split-heading"
import { ease, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap"
import { processImages, processSteps } from "@/lib/media"
import { cn } from "@/lib/utils"

/** Print crop marks around the frame: the sheet is a drawing before it is a room. */
function CropMarks() {
  const mark = "absolute h-3 w-3 border-grafit/50"
  return (
    <span aria-hidden="true" className="pointer-events-none">
      <span className={cn(mark, "-left-2.5 -top-2.5 border-l border-t")} />
      <span className={cn(mark, "-right-2.5 -top-2.5 border-r border-t")} />
      <span className={cn(mark, "-bottom-2.5 -left-2.5 border-b border-l")} />
      <span className={cn(mark, "-bottom-2.5 -right-2.5 border-b border-r")} />
    </span>
  )
}

/**
 * One kitchen, three states, one frame. The scroll is the pencil:
 * 01 the client's picture sits alone; 02 a sheet of tracing paper settles over it and the plan
 * draws itself line by line, in millimetres; 03 the paper lifts and a teracotă line sweeps across,
 * turning the drawing into the room behind it. Same scene on phone and desktop; only the layout changes.
 * Reduced motion gets the three states side by side, still.
 */
export function ProcessPin() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          wide: "(min-width: 768px)",
        },
        (ctx) => {
          const { motion, wide } = ctx.conditions as { motion: boolean; wide: boolean }
          if (!motion) return

          const q = gsap.utils.selector(root)
          const pin = q(".scene-pin")[0]
          if (!pin) return

          ScrollTrigger.config({ ignoreMobileResize: true })

          const lines = q(".plan-line")
          const ink = q(".plan-ink")
          const copies = q(".step-copy")
          const tags = q(".step-tag")
          const bars = q(".step-bar")
          const labels = q(".step-label")

          gsap.set(lines, { strokeDasharray: 1, strokeDashoffset: 1 })
          gsap.set(ink, { autoAlpha: 0 })
          gsap.set(q(".l-paper"), { autoAlpha: 0, yPercent: 4 })
          gsap.set(q(".l-render"), { clipPath: "inset(0% 100% 0% 0%)" })
          gsap.set(q(".l-render img"), { scale: 1.08 })
          gsap.set(q(".l-wipe"), { xPercent: 0, autoAlpha: 0 })
          gsap.set([copies.slice(1), tags.slice(1)], { autoAlpha: 0, y: 18 })
          gsap.set(bars, { scaleX: 0, transformOrigin: "left center" })
          gsap.set(labels, { opacity: 0.4 })
          gsap.set(labels[0], { opacity: 1 })

          const swap = (tl: gsap.core.Timeline, from: number, to: number, at: number) => {
            tl.to([copies[from], tags[from]], { autoAlpha: 0, y: -14, duration: 0.18, ease: "power1.in" }, at)
              .to([copies[to], tags[to]], { autoAlpha: 1, y: 0, duration: 0.3, ease: ease.drawer }, at + 0.2)
              .to(labels[from], { opacity: 0.4, duration: 0.2 }, at)
              .to(labels[to], { opacity: 1, duration: 0.2 }, at + 0.1)
          }

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: pin,
              start: "top top",
              end: wide ? "+=340%" : "+=280%",
              pin: true,
              scrub: 0.9,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              snap: {
                snapTo: "labelsDirectional",
                duration: { min: 0.35, max: 0.9 },
                delay: 0.08,
                ease: "power2.inOut",
              },
            },
          })

          // 01 — the picture, alone. A slow settle so the first beat is not dead.
          tl.addLabel("imagine", 0)
            .fromTo(q(".l-sketch img"), { scale: 1.06 }, { scale: 1, duration: 1 }, 0)
            .to(bars[0], { scaleX: 1, duration: 1 }, 0)

          // 02 — tracing paper settles, the plan draws itself, then the text and dimensions ink in.
          swap(tl, 0, 1, 0.9)
          tl.to(q(".l-paper"), { autoAlpha: 1, yPercent: 0, duration: 0.25, ease: "power2.out" }, 1)
            .to(lines, { strokeDashoffset: 0, duration: 0.35, stagger: { amount: 0.55 } }, 1.15)
            .to(ink, { autoAlpha: 1, duration: 0.25, stagger: { amount: 0.2 } }, 1.65)
            .fromTo(q(".l-paper svg"), { scale: 1 }, { scale: 1.08, duration: 1.1, transformOrigin: "40% 45%" }, 1)
            .to(bars[1], { scaleX: 1, duration: 1 }, 1)
            .addLabel("masura", 2)

          // 03 — paper lifts away, the line sweeps across and the drawing becomes the room.
          swap(tl, 1, 2, 2.05)
          tl.to(q(".l-paper"), { autoAlpha: 0, yPercent: -5, duration: 0.25, ease: "power2.in" }, 2.05)
            .to(q(".l-wipe"), { autoAlpha: 1, duration: 0.05 }, 2.25)
            .to(q(".l-render"), { clipPath: "inset(0% 0% 0% 0%)", duration: 0.75, ease: "power1.inOut" }, 2.25)
            .to(q(".l-wipe"), { xPercent: 100, duration: 0.75, ease: "power1.inOut" }, 2.25)
            .to(q(".l-render img"), { scale: 1, duration: 0.95 }, 2.25)
            .to(q(".l-wipe"), { autoAlpha: 0, duration: 0.1 }, 2.95)
            .to(bars[2], { scaleX: 1, duration: 1 }, 2.05)
            .addLabel("camera", 3.2)
        },
      )
    },
    { scope: root },
  )

  return (
    <section ref={root} className="bg-cream" aria-labelledby="proces-titlu">
      {/* Reduced motion: the three states side by side. */}
      <div className="process-static">
        <Shell className="py-24">
          <Eyebrow index="01">Cum lucrăm</Eyebrow>
          <h2 className="t-h2 mt-5 max-w-xl">
            De la imagine, la <em className="t-em">mobilierul</em> din casă.
          </h2>
          <ol className="mt-12 grid gap-12 md:grid-cols-3 md:gap-6">
            {processSteps.map((step, i) => (
              <li key={step.n}>
                <div className="relative aspect-[4/3] overflow-hidden bg-greige">
                  {i === 1 ? (
                    <div className="absolute inset-0 bg-cream">
                      <KitchenPlan />
                    </div>
                  ) : (
                    <Image
                      src={i === 0 ? processImages.sketch.src : processImages.final.src}
                      alt={i === 0 ? processImages.sketch.alt : processImages.final.alt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  )}
                </div>
                <p className="t-eyebrow mt-5 text-teracota">
                  {step.n} · {step.tag}
                </p>
                <h3 className="t-h3 mt-2">{step.title}</h3>
                <p className="t-body mt-3 text-grafit/75">{step.body}</p>
              </li>
            ))}
          </ol>
        </Shell>
      </div>

      <div className="process-scene">
        <div className="scene-pin flex h-[100svh] min-h-[34rem] flex-col pb-[4.75rem] pt-20 md:pb-10 md:pt-24">
          <Shell className="grid min-h-0 flex-1 grid-cols-1 content-center gap-5 [grid-template-areas:'head'_'frame'_'copy'] md:grid-cols-12 md:gap-x-10 md:gap-y-8 md:[grid-template-areas:'head_head_head_head_head_frame_frame_frame_frame_frame_frame_frame'_'copy_copy_copy_copy_copy_frame_frame_frame_frame_frame_frame_frame']">
            <div className="[grid-area:head] md:self-end">
              <Eyebrow index="01">Cum lucrăm</Eyebrow>
              <SplitHeading id="proces-titlu" className="t-h2 mt-3 !text-[clamp(1.75rem,7vw,3.6rem)] md:mt-5 md:!text-[clamp(2.2rem,3.6vw,3.6rem)]">
                De la imagine, la <em className="t-em">mobilierul</em> din casă.
              </SplitHeading>
            </div>

            {/* The frame. Layers, bottom to top: sketch, render (wiped in), tracing paper with the plan, wipe line. */}
            <figure className="relative min-h-0 [grid-area:frame] md:self-center">
              <div className="relative mx-auto aspect-[4/3] w-full max-w-[calc((100svh-15rem)*4/3)] md:max-w-[calc((100svh-9rem)*4/3)]">
                <CropMarks />
                <div className="absolute inset-0 overflow-hidden bg-greige">
                  <div className="l-sketch absolute inset-0">
                    <Image src={processImages.sketch.src} alt={processImages.sketch.alt} fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover" />
                  </div>
                  <div className="l-render absolute inset-0">
                    <Image src={processImages.final.src} alt={processImages.final.alt} fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover" />
                  </div>
                  <div className="l-paper absolute inset-0 bg-cream/[0.96] shadow-[0_-1px_0_rgba(35,32,29,0.08)]">
                    <KitchenPlan />
                  </div>
                  <div aria-hidden="true" className="l-wipe pointer-events-none absolute inset-0">
                    <span className="absolute inset-y-0 left-0 w-[2px] -translate-x-1/2 bg-teracota shadow-[0_0_0_1px_rgba(244,239,232,0.35)]" />
                    <span className="t-eyebrow absolute left-0 top-3 -translate-x-1/2 whitespace-nowrap bg-teracota px-2 py-1 text-[0.6rem] text-cream">
                      Constanța
                    </span>
                  </div>
                </div>

                {/* Stage tag, bottom-left of the frame. */}
                <div className="pointer-events-none absolute bottom-3 left-3 md:bottom-4 md:left-4">
                  {processSteps.map((step) => (
                    <span
                      key={step.n}
                      className="step-tag t-eyebrow absolute bottom-0 left-0 whitespace-nowrap bg-cream px-2.5 py-1.5 text-[0.62rem] text-grafit shadow-[3px_3px_0_0_#23201D] first:relative"
                    >
                      <span className="text-teracota">{step.n}</span> · {step.tag}
                    </span>
                  ))}
                </div>
              </div>
            </figure>

            <div className="[grid-area:copy] md:self-start">
              <div className="relative min-h-[7.5rem] md:min-h-[11rem]">
                {processSteps.map((step) => (
                  <div key={step.n} className="step-copy absolute inset-x-0 top-0 first:relative">
                    <h3 className="t-h3 !text-[1.4rem] md:!text-[2rem]">{step.title}</h3>
                    <p className="t-body mt-2 max-w-md text-[0.95rem] text-grafit/75 md:mt-3 md:text-base">{step.body}</p>
                  </div>
                ))}
              </div>

              {/* Stepper: three short rails that fill in turn. */}
              <ol className="mt-4 grid grid-cols-3 gap-3 md:mt-8">
                {processSteps.map((step) => (
                  <li key={step.n} className="step-label">
                    <div className="h-px bg-grafit/15">
                      <div className="step-bar h-px bg-teracota" />
                    </div>
                    <p className="t-eyebrow mt-2.5 text-[0.62rem] text-grafit">
                      {step.n} <span className="hidden sm:inline">{step.title}</span>
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </Shell>
        </div>
      </div>
    </section>
  )
}
