"use client"

import type { ComponentProps } from "react"

import { trackLead, type LeadMethod } from "@/lib/gtm"

type LeadLinkProps = ComponentProps<"a"> & {
  /** Which contact path started the lead. Mapped to a Google Ads conversion inside Tag Manager. */
  method: LeadMethod
}

/**
 * A normal link that also records the click.
 * The navigation is left to the browser; the dataLayer push does not wait on the network.
 */
export function LeadLink({ method, onClick, ...props }: LeadLinkProps) {
  return (
    <a
      {...props}
      onClick={(event) => {
        trackLead(method)
        onClick?.(event)
      }}
    />
  )
}
