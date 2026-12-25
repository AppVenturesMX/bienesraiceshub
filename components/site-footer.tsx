import Link from "next/link"
import { HubMark } from "./hub-mark"
import { SITE_NAME } from "@/lib/site"
import { brandFont } from "@/lib/fonts"

type SiteFooterProps = {
  /** Disclaimer específico de la propiedad mostrada (precio, fotos, etc.). Se omite en el home del Hub. */
  disclaimer?: string
}

export function SiteFooter({ disclaimer }: SiteFooterProps) {
  return (
    <footer className="border-t border-emerald-100 bg-slate-50 py-10">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <div className="flex items-center justify-center gap-3">
          <HubMark className="h-11 w-11 shrink-0 text-emerald-600 sm:h-14 sm:w-14" />
          <span className={`${brandFont.className} text-2xl tracking-tight text-slate-800`}>{SITE_NAME}</span>
        </div>

        {disclaimer && (
          <p className="mt-4 text-sm leading-relaxed text-slate-500">{disclaimer}</p>
        )}

        <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-slate-500">
          <Link href="/videos" className="underline underline-offset-2 hover:text-emerald-700">
            Videos
          </Link>
          <span aria-hidden="true">·</span>
          <Link href="/revista" className="underline underline-offset-2 hover:text-emerald-700">
            Revista
          </Link>
          <span aria-hidden="true">·</span>
          <Link href="/nosotros" className="underline underline-offset-2 hover:text-emerald-700">
            Quiénes somos
          </Link>
          <span aria-hidden="true">·</span>
          <a
            href="/docs/AVISO-DE-PRIVACIDAD-SISTEMA-SIS.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-emerald-700"
          >
            Aviso de privacidad
          </a>
          <span aria-hidden="true">·</span>
<Link
href="/admin/login"
className="underline underline-offset-2 hover:text-emerald-700"
>
Panel de administrador
</Link>
        </p>
        <p className="mt-4 text-sm text-slate-500">
          Este sitio y su contenido son propiedad y responsabilidad de Sistema SIS, S. de R.L. de C.V.
        </p>
        <p className="mt-4 text-sm text-slate-500">
          © 2026 Sistema SIS, S. de R.L. de C.V. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
