import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

/** Page column. Keeps type and cards on the same measure from phone to wide desktop. */
export function Shell({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 md:px-6", className)}>{children}</div>
}
