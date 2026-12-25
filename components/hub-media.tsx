import Link from "next/link"
import { ArrowRight, Play } from "lucide-react"
import { brandFont } from "@/lib/fonts"
import type { Articulo } from "@/lib/revista"
import { videoPoster, type HubVideo } from "@/lib/videos"

/** Entrada a Videos y Revista desde el inicio. */
export function HubMedia({ videos, articulos }: { videos: HubVideo[]; articulos: Articulo[] }) {
  if (!videos.length && !articulos.length) return null
  return (
    <section className="bg-slate-950 py-20 text-white sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-16 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        {videos.length > 0 && (
        <div>
          <h2 className={`${brandFont.className} text-balance text-4xl leading-[1.02] tracking-tight sm:text-5xl`}>Míralas en video</h2>
          <Link href="/videos" className="group mt-8 block" aria-label="Ver los videos de propiedades con Isis">
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              {videos.slice(0, 3).map((v) => (
                <div key={v.id} className="relative overflow-hidden rounded-2xl">
                  <img src={videoPoster(v)} alt="" loading="lazy" className="aspect-[9/16] w-full object-cover" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-emerald-700 transition-transform group-hover:scale-110">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                  </span>
                </div>
              ))}
            </div>
            <span className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-emerald-400 decoration-2 underline-offset-8">
              Ver los videos
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
        )}
        {articulos.length > 0 && (
        <div>
          <h2 className={`${brandFont.className} text-balance text-4xl leading-[1.02] tracking-tight sm:text-5xl`}>Lee la revista</h2>
          <ul className="mt-5 divide-y divide-white/15">
            {articulos.slice(0, 3).map((a) => (
              <li key={a.slug}>
                <Link href={`/revista/${a.slug}`} className="block py-5 hover:text-emerald-300">
                  <span className="text-sm font-semibold text-emerald-400">{a.seccion}</span>
                  <span className="mt-1 block text-xl font-semibold leading-snug">{a.titulo}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/revista"
            className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-emerald-400 decoration-2 underline-offset-8"
          >
            Ir a la revista
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        )}
      </div>
    </section>
  )
}
