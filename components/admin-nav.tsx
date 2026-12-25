"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const apartados = [
  { href: "/admin/propiedades", texto: "Propiedades" },
  { href: "/admin/videos", texto: "Videos" },
  { href: "/admin/revista", texto: "Revista" },
]

export function AdminNav() {
  const ruta = usePathname()
  if (ruta.endsWith("/vista")) return null
  return (
    <nav aria-label="Panel" className="border-b border-neutral-200 bg-white">
      <ul className="mx-auto flex max-w-5xl gap-6 px-6">
        {apartados.map((a) => {
          const activo = ruta.startsWith(a.href)
          return (
            <li key={a.href}>
              <Link
                href={a.href}
                aria-current={activo ? "page" : undefined}
                className={`flex min-h-12 items-center border-b-2 text-sm font-medium ${
                  activo ? "border-emerald-600 text-neutral-900" : "border-transparent text-neutral-600 hover:text-neutral-900"
                }`}
              >
                {a.texto}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
