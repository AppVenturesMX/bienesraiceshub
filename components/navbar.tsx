"use client"

import Link from "next/link"
import { HubMark } from "./hub-mark"
import { MobileMenu } from "./mobile-menu"
import { WhatsAppIcon } from "./whatsapp-icon"
import { GENERAL_WHATSAPP_URL, SITE_NAME } from "@/lib/site"
import { brandFont } from "@/lib/fonts"

type NavbarProps = {
  /** En una página de propiedad, ancla a sus propias secciones internas. En el home del Hub, enlaza a la sección de propiedades. En "Quiénes somos", ancla a sus propias secciones. */
  mode?: "hub" | "property" | "about" | "media"
  whatsappUrl?: string
}

function scrollTo(id: string) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: "smooth" })
}

const linkClass =
  "text-base font-semibold text-slate-100 drop-shadow-sm transition-colors hover:text-white lg:whitespace-nowrap lg:text-sm xl:text-base"

export function Navbar({ mode = "hub", whatsappUrl = GENERAL_WHATSAPP_URL }: NavbarProps) {
  return (
    <header className="absolute inset-x-0 top-0 z-40 w-full">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <HubMark className="h-10 w-10 shrink-0 text-emerald-400 drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)] sm:h-14 sm:w-14" />
          <span className={`${brandFont.className} whitespace-nowrap text-lg tracking-tight text-white drop-shadow-sm max-[379px]:text-sm sm:text-2xl`}>
            {SITE_NAME}
          </span>
        </Link>

        <div className="hidden items-center lg:flex lg:gap-5 xl:gap-8">
          {mode === "property" ? (
            <>
              <button
                onClick={() => scrollTo("ubicacion")}
                className="text-base font-semibold text-slate-100 drop-shadow-sm transition-colors hover:text-white lg:whitespace-nowrap lg:text-sm xl:text-base"
              >
                Ubicación
              </button>
              <button
                onClick={() => scrollTo("espacios")}
                className="text-base font-semibold text-slate-100 drop-shadow-sm transition-colors hover:text-white lg:whitespace-nowrap lg:text-sm xl:text-base"
              >
                La propiedad
              </button>
            </>
          ) : mode === "media" ? (
            <>
              <Link href="/#nosotros" className={linkClass}>
                Por qué nosotros
              </Link>
              <Link href="/#propiedades" className={linkClass}>
                Propiedades
              </Link>
              <Link href="/#como-funciona" className={linkClass}>
                Cómo funciona
              </Link>
            </>
          ) : mode === "about" ? (
            <>
              <Link
                href="/"
                className="text-base font-semibold text-slate-100 drop-shadow-sm transition-colors hover:text-white lg:whitespace-nowrap lg:text-sm xl:text-base"
              >
                Inicio
              </Link>
              <button
                onClick={() => scrollTo("especialidades")}
                className="text-base font-semibold text-slate-100 drop-shadow-sm transition-colors hover:text-white lg:whitespace-nowrap lg:text-sm xl:text-base"
              >
                Especialidades
              </button>
              <button
                onClick={() => scrollTo("valores")}
                className="text-base font-semibold text-slate-100 drop-shadow-sm transition-colors hover:text-white lg:whitespace-nowrap lg:text-sm xl:text-base"
              >
                Valores
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => scrollTo("nosotros")}
                className="text-base font-semibold text-slate-100 drop-shadow-sm transition-colors hover:text-white lg:whitespace-nowrap lg:text-sm xl:text-base"
              >
                Por qué nosotros
              </button>
              <button
                onClick={() => scrollTo("propiedades")}
                className="text-base font-semibold text-slate-100 drop-shadow-sm transition-colors hover:text-white lg:whitespace-nowrap lg:text-sm xl:text-base"
              >
                Propiedades
              </button>
              <button
                onClick={() => scrollTo("como-funciona")}
                className="text-base font-semibold text-slate-100 drop-shadow-sm transition-colors hover:text-white lg:whitespace-nowrap lg:text-sm xl:text-base"
              >
                Cómo funciona
              </button>
            </>
          )}
          {mode !== "property" && (
            <>
              <Link href="/videos" className={`${linkClass} hidden lg:inline`}>
                Videos
              </Link>
              <Link href="/revista" className={`${linkClass} hidden lg:inline`}>
                Revista
              </Link>
            </>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-500/50 ring-1 ring-white/40 transition-all hover:-translate-y-0.5 hover:from-emerald-300 hover:to-emerald-400 hover:shadow-emerald-400/60 sm:gap-2 sm:px-6 sm:py-3 sm:text-base"
        >
          <WhatsAppIcon className="hidden h-5 w-5 sm:block" />
          <span>
            Agendar<span className="max-sm:sr-only"> visita</span>
          </span>
        </a>
        <MobileMenu />
        </div>
      </nav>
    </header>
  )
}
