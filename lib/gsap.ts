"use client"

/**
 * GSAP entry for client components.
 * Plugins register at import. Animation calls stay inside useGSAP, which runs in the browser.
 */
import gsap from "gsap"
import { CustomEase } from "gsap/CustomEase"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, useGSAP)

/**
 * One motion vocabulary for the whole site.
 * "drawer" is a soft-close drawer: fast out of the rail, long quiet settle.
 * "hinge" is slower and heavier, for photographs and large surfaces.
 */
export const ease = {
  drawer: CustomEase.create("drawer", "0.16, 1, 0.3, 1"),
  hinge: CustomEase.create("hinge", "0.65, 0, 0.15, 1"),
} as const

export const dur = {
  quick: 0.45,
  base: 0.9,
  slow: 1.3,
} as const

export { gsap, ScrollTrigger, SplitText, useGSAP }
