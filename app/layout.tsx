import type { ReactNode } from "react"
import { Suspense } from "react"
import type { Metadata, Viewport } from "next"
import { Fraunces, IBM_Plex_Mono, Instrument_Sans } from "next/font/google"
import { GoogleTagManager } from "@next/third-parties/google"

import "./globals.css"
import { ContactBar } from "@/components/site/contact-actions"
import { CookieBanner } from "@/components/site/cookie-banner"
import { GoogleConsent } from "@/components/site/google-consent"
import Footer from "@/components/footer"
import Navbar from "@/components/navbar"
import { GTM_ID, gtmCallConversion, gtmConsentBootstrap } from "@/lib/gtm"
import { site } from "@/lib/site"

/** Reading and interface face. Narrow, calm at small sizes, carries Romanian diacritics cleanly. */
const sans = Instrument_Sans({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-sans",
})

/** Drawing-sheet face: labels, figure numbers, dimensions, coordinates. The voice of the plan. */
const mono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-mono",
})

/** Display serif for headlines. DM Sans stays the logo and interface face. */
const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
  variable: "--font-display",
})

export const metadata: Metadata = {
  title: {
    default: "Pro100 Mobilier | Mobilier la comandă, lucrat în Constanța",
    template: "%s | Pro100 Mobilier",
  },
  description: site.lede,
  keywords: [
    "mobilier personalizat",
    "mobilă la comandă",
    "bucătării la comandă",
    "dressing",
    "mobilier HoReCa",
    "Constanța",
    "Pro100 Mobilier",
  ],
  icons: {
    icon: [
      { url: "/PRO100-Mobilier-Logo-Final/PRO100_favicon_32px.png", sizes: "32x32", type: "image/png" },
      { url: "/PRO100-Mobilier-Logo-Final/PRO100_favicon_512px.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/PRO100-Mobilier-Logo-Final/PRO100_favicon_180px.png",
  },
}

export const viewport: Viewport = {
  themeColor: "#F4EFE8",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" suppressHydrationWarning>
      <head>
        {/* Marks that scripts run, before first paint, so motion-only styles never hide content without them. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* Consent Mode before the container, so the first hit already knows the saved choice. */}
        <script id="gtm-consent" dangerouslySetInnerHTML={{ __html: gtmConsentBootstrap }} />
        {/* Call conversion is queued while consent is already set. This script then starts gtag.js. */}
        <script id="ads-call-conversion" dangerouslySetInnerHTML={{ __html: gtmCallConversion }} />
      </head>
      <body className={`${sans.variable} ${mono.variable} ${fraunces.variable} font-sans bg-cream text-grafit`}>
        {/* Loads after the page is interactive. The consent script above has already queued the default. */}
        <GoogleTagManager gtmId={GTM_ID} />
        {/* useSearchParams opts this listener out of static rendering unless it sits in Suspense. */}
        <Suspense fallback={null}>
          <GoogleConsent />
        </Suspense>
        <a
          href="#continut"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-cream focus:px-4 focus:py-2"
        >
          Sari la conținut
        </a>
        <Navbar />
        <main id="continut">
          {children}
        </main>
        <Footer />
        <ContactBar />
        <CookieBanner />
      </body>
    </html>
  )
}
