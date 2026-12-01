"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown, Menu, X } from "lucide-react"

import { ContactActions } from "@/components/site/contact-actions"
import { ease, gsap, useGSAP } from "@/lib/gsap"
import { rooms } from "@/lib/media"
import { logos, site } from "@/lib/site"
import { cn } from "@/lib/utils"

const links = [
  { href: "/", label: "Acasă" },
  { href: "/despre-noi", label: "Despre noi" },
  { href: "/contact", label: "Contact" },
]

/** Cream type over a photo. Teracotă only once the bar sits on crem, where the contrast holds. */
function navClass(solid: boolean, active: boolean) {
  return cn(
    "u-link text-sm font-medium transition-colors duration-300",
    solid ? "text-grafit" : "text-cream",
    solid && active && "text-teracota",
    active && "bg-[length:100%_1px]",
  )
}

/**
 * Header over photography until the page scrolls.
 * On a phone the full horizontal logo is shown first, then it eases into the sign.
 */
export default function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const menuRef = useRef<HTMLElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [roomsOpen, setRoomsOpen] = useState(false)
  const roomsRef = useRef<HTMLDivElement>(null)
  // Only pages that open on a photograph get the transparent bar. Everything else, 404 included, starts solid.
  const overPhoto = pathname === "/" || pathname === "/despre-noi" || pathname.startsWith("/mobilier-personalizat")
  const solid = scrolled || menuOpen || !overPhoto
  const showSign = scrolled && !menuOpen
  const mobilierActive = pathname.startsWith("/mobilier-personalizat")

  useEffect(() => {
    // The bar steps aside while reading downward and returns the moment the reader scrolls back.
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 12)
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 240)
        last = y
      }
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setRoomsOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen && !roomsOpen) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false)
        setRoomsOpen(false)
      }
    }

    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [menuOpen, roomsOpen])

  // Menu items arrive one after another, the way drawers are pulled in order.
  useGSAP(
    () => {
      if (!menuOpen || !menuRef.current) return
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(menuRef.current!.querySelectorAll(".menu-item"), {
          autoAlpha: 0,
          y: 18,
          duration: 0.7,
          stagger: 0.035,
          ease: ease.drawer,
        })
      })
    },
    { dependencies: [menuOpen] },
  )

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : ""
    return () => {
      document.documentElement.style.overflow = ""
    }
  }, [menuOpen])

  useEffect(() => {
    if (!roomsOpen) return

    const onPointer = (event: PointerEvent) => {
      if (!roomsRef.current?.contains(event.target as Node)) setRoomsOpen(false)
    }

    window.addEventListener("pointerdown", onPointer)
    return () => window.removeEventListener("pointerdown", onPointer)
  }, [roomsOpen])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
        solid ? "border-b border-grafit/10 bg-cream/90 backdrop-blur-md" : "border-b border-transparent bg-transparent",
        hidden && !menuOpen && "-translate-y-full",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:h-20 md:px-6">
        <Link href="/" aria-label="Pro100 Mobilier, pagina principală" className="relative flex h-12 shrink-0 items-center md:h-14">
          <Image
            src={solid ? logos.color : logos.white}
            alt=""
            width={220}
            height={48}
            unoptimized
            priority
            className={cn(
              "h-11 w-auto origin-left transition-all duration-300 md:h-12",
              showSign && "pointer-events-none absolute left-0 scale-90 opacity-0 md:pointer-events-auto md:static md:scale-100 md:opacity-100",
            )}
          />
          <Image
            src={logos.symbol}
            alt=""
            width={48}
            height={48}
            unoptimized
            className={cn(
              "h-12 w-12 origin-left transition-all duration-300 md:hidden",
              showSign ? "opacity-100" : "pointer-events-none absolute left-0 scale-90 opacity-0",
            )}
          />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          <Link href="/" className={navClass(solid, pathname === "/")}>
            Acasă
          </Link>

          <div ref={roomsRef} className="relative">
            <div className="flex items-center gap-1">
              <Link href="/mobilier-personalizat" className={navClass(solid, mobilierActive)}>
                Mobilier
              </Link>
              <button
                type="button"
                aria-expanded={roomsOpen}
                aria-controls="lista-camere"
                onClick={() => setRoomsOpen((open) => !open)}
                className={cn("rounded-sm p-1", solid ? "text-grafit" : "text-cream")}
              >
                <ChevronDown className={cn("h-4 w-4 transition-transform", roomsOpen && "rotate-180")} aria-hidden="true" />
                <span className="sr-only">Deschide camerele</span>
              </button>
            </div>
            {roomsOpen ? (
              <div id="lista-camere" className="absolute -left-3 top-full z-10 mt-4 w-64 border border-grafit/10 bg-cream p-2 shadow-[6px_6px_0_0_rgba(35,32,29,0.08)] animate-in fade-in-0 slide-in-from-top-1 duration-300">
                <Link href="/mobilier-personalizat" className="block px-3 py-2 text-sm font-medium text-grafit transition-colors hover:bg-greige/50">
                  Vedere de ansamblu
                </Link>
                {rooms.map((room) => (
                  <Link
                    key={room.slug}
                    href={room.href}
                    className={cn(
                      "block px-3 py-2 text-sm text-grafit transition-colors hover:bg-greige/50 hover:text-teracota",
                      pathname === room.href && "text-teracota",
                    )}
                  >
                    {room.nav}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          {links.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={navClass(solid, pathname === link.href)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <ContactActions />
        </div>

        <button
          type="button"
          className={cn("inline-flex h-11 w-11 items-center justify-center lg:hidden", solid ? "text-grafit" : "text-cream")}
          aria-expanded={menuOpen}
          aria-controls="meniu-mobil"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          <span className="sr-only">{menuOpen ? "Închide meniul" : "Deschide meniul"}</span>
        </button>
      </div>

      {menuOpen ? (
        <nav
          ref={menuRef}
          id="meniu-mobil"
          aria-label="Mobil"
          className="absolute inset-x-0 top-full z-50 flex h-[calc(100dvh-4rem)] flex-col overflow-y-auto bg-cream px-4 pb-8 pt-6 lg:hidden"
        >
          <ul className="flex flex-col">
            {[
              { href: "/", label: "Acasă" },
              { href: "/mobilier-personalizat", label: "Mobilier" },
              { href: "/despre-noi", label: "Despre noi" },
              { href: "/contact", label: "Contact" },
            ].map((link, i) => (
              <li key={link.href} className="menu-item border-b border-grafit/10">
                <Link
                  href={link.href}
                  className={cn(
                    "flex items-baseline gap-4 py-4 font-display text-[2rem] font-[380] leading-none tracking-[-0.02em]",
                    pathname === link.href && "text-teracota",
                  )}
                >
                  <span className="t-eyebrow tnum w-6 text-grafit/40">{String(i + 1).padStart(2, "0")}</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <p className="menu-item t-eyebrow mt-8 text-teracota">Camere</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-4">
            {rooms.map((room) => (
              <li key={room.slug} className="menu-item">
                <Link href={room.href} className={cn("block py-2.5 text-base", pathname === room.href && "text-teracota")}>
                  {room.nav}
                </Link>
              </li>
            ))}
          </ul>

          <div className="menu-item mt-auto pt-10">
            <ContactActions />
            <p className="t-caption tnum mt-6 text-grafit/50">{site.origin} · {site.coords}</p>
          </div>
        </nav>
      ) : null}
    </header>
  )
}
