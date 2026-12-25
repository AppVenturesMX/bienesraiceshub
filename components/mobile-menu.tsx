"use client"

import Link from "next/link"
import { useRef } from "react"
import { Menu, X } from "lucide-react"
import { brandFont } from "@/lib/fonts"

const enlaces = [
  { href: "/#propiedades", texto: "Propiedades" },
  { href: "/videos", texto: "Videos" },
  { href: "/revista", texto: "Revista" },
  { href: "/#nosotros", texto: "Por qué nosotros" },
  { href: "/#como-funciona", texto: "Cómo funciona" },
  { href: "/nosotros", texto: "Quiénes somos" },
]

const botonClass =
  "flex h-11 w-11 items-center justify-center rounded-full bg-slate-950/50 text-white ring-1 ring-white/30 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"

/** Menú para celular y tableta. Usa <dialog>: el navegador se encarga del foco, la tecla Escape y de quedar sobre todo lo demás. */
export function MobileMenu() {
  const ref = useRef<HTMLDialogElement>(null)
  const cerrar = () => ref.current?.close()

  return (
    <div className="lg:hidden">
      <button type="button" aria-label="Abrir menú" onClick={() => ref.current?.showModal()} className={botonClass}>
        <Menu className="h-5 w-5" />
      </button>
      <dialog
        ref={ref}
        aria-label="Menú"
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-emerald-950 px-6 py-5 text-white"
      >
        <div className="flex justify-end">
          <button type="button" aria-label="Cerrar menú" onClick={cerrar} className={botonClass}>
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav aria-label="Principal">
          <ul className="mt-6">
            {enlaces.map((e) => (
              <li key={e.href} className="border-b border-white/15">
                <Link
                  href={e.href}
                  onClick={cerrar}
                  className={`${brandFont.className} block py-4 text-3xl tracking-tight hover:text-emerald-300`}
                >
                  {e.texto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </div>
  )
}
