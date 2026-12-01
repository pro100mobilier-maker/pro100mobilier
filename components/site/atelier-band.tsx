import { Eyebrow } from "@/components/site/eyebrow";
import { Reveal } from "@/components/site/reveal";
import { Shell } from "@/components/site/shell";
import { SplitHeading } from "@/components/site/split-heading";
import { materials, site, workflow } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * The factory, told as a route instead of a boast. Four stages; the two in the middle never leave
 * Constanța. The reader draws the conclusion. Below, the surfaces the work moves through, named.
 */
export function AtelierBand() {
  const run = [...materials, ...materials];

  return (
    <section
      className="relative overflow-hidden bg-grafit text-cream"
      aria-labelledby="atelier-titlu"
    >
      {/* Riflaj texture, barely there, on the right edge only. */}
      <div
        aria-hidden="true"
        className="slats pointer-events-none absolute inset-y-0 right-0 w-1/3 text-cream opacity-[0.035]"
      />

      <Reveal>
        <Shell className="relative grid gap-14 py-24 md:grid-cols-12 md:gap-10 md:py-32">
          <div className="md:col-span-6">
            <Eyebrow index="03" tone="light">
              Atelierul
            </Eyebrow>
            <SplitHeading id="atelier-titlu" className="t-h2 mt-5">
              Între măsurătoare și montaj, piesa pleacă din{" "}
              <em className="t-em text-[#E2B49C]">Constanța</em>.
            </SplitHeading>
            <p className="reveal-item t-lede mt-8 text-cream/70">
              Debitarea, cantul, finisajul și proba se fac în aceeași fabrică.
              Sertarul ajunge la dumneavoastră deja deschis și închis de cineva
              care știe ce urmărește.
            </p>
          </div>

          <ol className="md:col-span-5 md:col-start-8 md:self-end">
            {workflow.map((row, i) => {
              const inFactory = row.place.includes("Constanța");
              return (
                <li key={row.step} className="reveal-item">
                  <div className="reveal-rule h-px bg-cream/20" />
                  <div className="grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-5">
                    <span className="t-eyebrow tnum text-cream/40">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "t-h3 !text-[1.35rem] md:!text-[1.6rem]",
                        !inFactory && "text-cream/55",
                      )}
                    >
                      {row.step}
                    </span>
                    <span
                      className={cn(
                        "t-caption text-right",
                        inFactory ? "text-[#E2B49C]" : "text-cream/45",
                      )}
                    >
                      {row.place}
                    </span>
                  </div>
                </li>
              );
            })}
            <li aria-hidden="true" className="reveal-item">
              <div className="reveal-rule h-px bg-cream/20" />
              <p className="t-caption tnum mt-5 text-cream/40">{site.coords}</p>
            </li>
          </ol>
        </Shell>
      </Reveal>

      {/* The range, named. Hover pauses it; reduced motion lays it out as a still list. */}
      <div
        className="marquee relative border-t border-cream/10 py-7 md:py-9"
        aria-label="Materiale lucrate"
      >
        <ul className="marquee-track flex w-max items-center">
          {run.map((name, i) => (
            <li
              key={`${name}-${i}`}
              aria-hidden={i >= materials.length}
              className="flex items-center font-display text-[clamp(1.75rem,4vw,3rem)] font-[340] italic leading-none text-cream/85"
            >
              <span className="px-6 md:px-10">{name}</span>
              <span
                aria-hidden="true"
                className="slats h-6 w-5 text-teracota opacity-80 md:h-8"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
