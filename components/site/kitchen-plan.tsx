import { cn } from "@/lib/utils"

/**
 * Plan sheet for the island kitchen in the sketch. Drawn by hand in SVG so it matches the picture,
 * speaks Romanian, and carries the Pro100 title block. Scale on screen: 1 px = 6.25 mm.
 *
 * Every stroked element has pathLength="1" and the class `plan-line`, so the scene can draw it
 * with a dash offset. Text and fills carry `plan-ink` and fade in after the lines.
 */
export function KitchenPlan({ className }: { className?: string }) {
  const units = [600, 600, 900, 600, 600, 500, 600] // base run, mm
  const s = 0.16 // px per mm
  let x = 110

  return (
    <svg
      viewBox="0 0 1200 900"
      role="img"
      aria-label="Planșă tehnică: bucătărie cu insulă, vedere de sus, cote în milimetri."
      className={cn("h-full w-full", className)}
      fill="none"
      stroke="#23201D"
      strokeLinecap="square"
    >
      <defs>
        <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="#23201D" strokeWidth="1" opacity="0.5" />
        </pattern>
        <pattern id="grid" width="25" height="25" patternUnits="userSpaceOnUse">
          <path d="M25 0H0V25" stroke="#7A4E2D" strokeWidth="0.5" opacity="0.12" />
        </pattern>
      </defs>

      {/* Paper grid */}
      <rect className="plan-ink" x="0" y="0" width="1200" height="900" fill="url(#grid)" stroke="none" />

      {/* Walls: outer line, inner line, hatched section between. Window gap on the left wall. */}
      <path className="plan-ink" d="M96 76H924V744H96Z M110 90V730H910V90Z" fillRule="evenodd" fill="url(#hatch)" stroke="none" />
      <rect className="plan-ink" x="95" y="250" width="16" height="270" fill="#F4EFE8" stroke="none" />
      <path className="plan-line" pathLength={1} strokeWidth="2.5" d="M96 250V76H924V744H96V520" />
      <path className="plan-line" pathLength={1} strokeWidth="1.5" d="M110 250V90H910V730H110V520" />
      {/* Window */}
      <path className="plan-line" pathLength={1} strokeWidth="1" d="M96 250V520M103 250V520M110 250V520" />

      {/* Base run along the top wall, 600 deep */}
      {units.map((w, i) => {
        const width = w * s
        const el = (
          <rect key={i} className="plan-line" pathLength={1} x={x} y={90} width={width} height={96} strokeWidth="1.25" />
        )
        x += width
        return el
      })}
      {/* Tall oven column, marked with the diagonal cross used for full-height units */}
      <rect className="plan-line" pathLength={1} x="814" y="90" width="96" height="96" strokeWidth="1.25" />
      <path className="plan-line" pathLength={1} strokeWidth="0.75" d="M814 90L910 186M910 90L814 186" />
      {/* Wall cabinets above, dashed */}
      <path className="plan-ink" d="M110 146H814" strokeWidth="1" strokeDasharray="6 5" />
      {/* Hob on the 900 unit */}
      {[0, 1].flatMap((r) =>
        [0, 1].map((c) => (
          <circle key={`${r}${c}`} className="plan-line" pathLength={1} cx={326 + c * 40} cy={118 + r * 40} r="13" strokeWidth="1" />
        )),
      )}

      {/* Island 2800 × 1100: solid oak top, oak side panels, fluted (riflaj) front toward the stools, sink */}
      <rect className="plan-line" pathLength={1} x="286" y="378" width="448" height="176" strokeWidth="2" />
      <path className="plan-line" pathLength={1} strokeWidth="5" d="M289 381V551M731 381V551" />
      <path
        className="plan-ink"
        strokeWidth="0.75"
        opacity="0.55"
        d={Array.from({ length: 53 }, (_, i) => `M${298 + i * 8} 540V552`).join("")}
      />
      <rect className="plan-line" pathLength={1} x="340" y="398" width="128" height="72" rx="6" strokeWidth="1.25" />
      <circle className="plan-line" pathLength={1} cx="404" cy="434" r="7" strokeWidth="1" />
      {/* Pendants */}
      {[410, 510, 610].map((cx) => (
        <circle key={cx} className="plan-ink" cx={cx} cy="466" r="20" strokeWidth="1" strokeDasharray="3 4" />
      ))}
      {/* Stools */}
      {[360, 460, 560, 660].map((cx) => (
        <circle key={cx} className="plan-line" pathLength={1} cx={cx} cy="592" r="26" strokeWidth="1.25" />
      ))}

      {/* Dimensions, in teracotă */}
      <g stroke="#B4552E" strokeWidth="1">
        <path className="plan-line" pathLength={1} d="M110 50H910M110 42V58M910 42V58" />
        <path className="plan-line" pathLength={1} d="M66 90V730M58 90H74M58 730H74" />
        <path className="plan-line" pathLength={1} d="M286 660H734M286 652V668M734 652V668" />
        <path className="plan-line" pathLength={1} d="M770 186V378M762 186H778M762 378H778" />
        <path className="plan-line" pathLength={1} d="M770 378V554M762 554H778" />
        <path className="plan-line" pathLength={1} d="M814 214H910M814 206V222M910 206V222" />
      </g>
      <g className="plan-ink" fill="#B4552E" stroke="none" fontFamily="var(--font-mono), monospace" fontSize="15" textAnchor="middle">
        <text x="510" y="40">5000</text>
        <text x="52" y="414" transform="rotate(-90 52 414)">4000</text>
        <text x="510" y="686">2800</text>
        <text x="798" y="286" transform="rotate(-90 798 286)">1200</text>
        <text x="798" y="470" transform="rotate(-90 798 470)">1100</text>
        <text x="862" y="238">600</text>
      </g>

      {/* Labels */}
      <g className="plan-ink" fill="#23201D" stroke="none" fontFamily="var(--font-mono), monospace" fontSize="13" letterSpacing="1">
        <text x="148" y="210">CORP BAZĂ 600</text>
        <text x="346" y="210">PLITĂ</text>
        <text x="828" y="78">COLOANĂ CUPTOR</text>
        <text x="510" y="512" textAnchor="middle">INSULĂ · BLAT STEJAR MASIV 40</text>
        <text x="350" y="490">CHIUVETĂ</text>
        <text x="120" y="390" transform="rotate(-90 120 390)">FEREASTRĂ</text>
      </g>

      {/* Title block */}
      <g className="plan-ink" stroke="#23201D" strokeWidth="1">
        <rect x="944" y="560" width="232" height="270" />
        <path d="M944 610H1176M944 660H1176M944 710H1176M944 760H1176M1060 710V830" />
      </g>
      <g className="plan-ink" stroke="none" fontFamily="var(--font-mono), monospace" fill="#23201D">
        <text x="958" y="592" fontSize="17" fontWeight="500" letterSpacing="2">PRO100 MOBILIER</text>
        <text x="958" y="632" fontSize="10" opacity="0.6" letterSpacing="1">PROIECT</text>
        <text x="958" y="650" fontSize="13">Bucătărie cu insulă</text>
        <text x="958" y="682" fontSize="10" opacity="0.6" letterSpacing="1">VEDERE</text>
        <text x="958" y="700" fontSize="13">Plan, de sus</text>
        <text x="958" y="732" fontSize="10" opacity="0.6" letterSpacing="1">SCARA</text>
        <text x="958" y="750" fontSize="13">1:20</text>
        <text x="1074" y="732" fontSize="10" opacity="0.6" letterSpacing="1">PLANȘA</text>
        <text x="1074" y="750" fontSize="13">02 / 03</text>
        <text x="958" y="782" fontSize="10" opacity="0.6" letterSpacing="1">EXECUȚIE</text>
        <text x="958" y="800" fontSize="13" fill="#B4552E">Fabrica, Constanța</text>
        <text x="958" y="820" fontSize="10" opacity="0.6">Cote în mm</text>
      </g>

      {/* North mark */}
      <g className="plan-ink" stroke="#23201D" strokeWidth="1" fontFamily="var(--font-mono), monospace">
        <circle cx="1060" cy="130" r="26" />
        <path d="M1060 98V162M1060 98L1052 116M1060 98L1068 116" />
        <text x="1060" y="186" fontSize="12" textAnchor="middle" stroke="none" fill="#23201D">N</text>
      </g>
    </svg>
  )
}
