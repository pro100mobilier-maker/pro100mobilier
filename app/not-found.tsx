import Link from "next/link"

import { Eyebrow } from "@/components/site/eyebrow"
import { Shell } from "@/components/site/shell"

/** Branded missing page, so an old address does not land on an empty template. */
export default function NotFound() {
  return (
    <section className="bg-cream pb-28 pt-36 md:pt-44">
      <Shell>
        <Eyebrow index="404">Pagina lipsește</Eyebrow>
        <h1 className="t-display mt-6 max-w-[14ch] !text-[clamp(2.5rem,6vw,4.75rem)]">
          Pagina nu este aici. Mobilierul, <em className="t-em">da</em>.
        </h1>
        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center bg-teracota px-5 text-sm font-medium tracking-[0.06em] text-cream shadow-[4px_4px_0_0_#23201D] transition-transform hover:-translate-y-px"
          >
            Acasă
          </Link>
          <Link
            href="/mobilier-personalizat"
            className="inline-flex min-h-11 items-center border border-grafit px-5 text-sm font-medium tracking-[0.06em] shadow-[4px_4px_0_0_#D9CFC2] transition-transform hover:-translate-y-px"
          >
            Mobilier personalizat
          </Link>
        </div>
      </Shell>
    </section>
  )
}
