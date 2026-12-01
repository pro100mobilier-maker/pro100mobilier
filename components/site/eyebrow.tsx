import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

type EyebrowProps = {
  children: ReactNode
  /** Section number, as on a drawing sheet. Optional, so inner pages can drop it. */
  index?: string
  tone?: "teracota" | "light"
  className?: string
}

/**
 * Small label above a headline. Teracotă, tracked out, never a second accent color.
 * The short rule between number and name is the same hairline used across the site.
 */
export function Eyebrow({ children, index, tone = "teracota", className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "t-eyebrow flex items-center gap-3",
        tone === "teracota" ? "text-teracota" : "text-greige",
        className,
      )}
    >
      {index ? (
        <>
          <span>{index}</span>
          <span aria-hidden="true" className="eyebrow-rule h-px w-8 origin-left bg-current opacity-60" />
        </>
      ) : null}
      <span>{children}</span>
    </p>
  )
}
