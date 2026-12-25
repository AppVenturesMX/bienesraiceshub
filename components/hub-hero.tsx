import Link from "next/link"
import { ArrowDown } from "lucide-react"
import { HubSello } from "./hub-sello"
import { IntentSelector } from "./intent-selector"
import { brandFont } from "@/lib/fonts"
import { SITE_TAGLINE } from "@/lib/site"

type HubHeroProps = {
  /** Propiedad de la foto de portada. Si ya no está disponible, la foto se muestra sin su etiqueta de venta. */
  destacada?: { slug: string; lugar: string; precio: string }
}

// La portada es una foto real del catálogo: la sala de Casa Arrecife con las
// puertas abiertas al mar. Al cargar, dos hojas se abren y la descubren; al
// bajar, la cámara avanza hacia la puerta. Las animaciones están en globals.css.
export function HubHero({ destacada }: HubHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-slate-950 text-white">
      <div className="relative flex min-h-[100svh] flex-col justify-end">
        <div className="absolute inset-x-0 top-0 -z-10 h-[66%] overflow-hidden [mask-image:linear-gradient(to_bottom,black_85%,transparent_99%)] md:h-full md:[mask-image:none]" aria-hidden="true">
          <img
            src="/media/portada-arrecife.jpg"
            alt=""
            fetchPriority="high"
            className="portada-foto h-full w-full object-cover object-[84%_100%] md:object-bottom"
          />
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-slate-950/80 to-transparent" />
          <div className="absolute inset-x-0 -bottom-px h-1/2 bg-gradient-to-t from-slate-950 via-slate-950/75 to-transparent md:h-3/5" />
        </div>

        <div className="mx-auto w-full max-w-6xl px-4 pb-32 pt-32 sm:px-6 md:pb-16">
          <div className="relative">
          <h1
            className={`${brandFont.className} portada-texto text-[clamp(3.25rem,9vw,8.25rem)] leading-[0.92] tracking-[-0.045em]`}
          >
            Abre la puerta{" "}
            <span className="block">
              a Baja <br className="md:hidden" />
              California.
            </span>
          </h1>
          <HubSello className="absolute bottom-0 right-0" />
          </div>
          <div className="portada-texto portada-texto-2 mt-7 flex flex-col gap-7 xl:flex-row xl:items-center xl:gap-12">
            <p className="max-w-xl text-pretty text-xl leading-relaxed text-slate-100">{SITE_TAGLINE}</p>
            <a
              href="#propiedades"
              className="inline-flex min-h-14 shrink-0 items-center justify-center gap-2.5 self-start rounded-full bg-emerald-400 px-8 text-lg font-bold text-emerald-950 transition-colors hover:bg-emerald-300 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Ver propiedades
              <ArrowDown className="h-5 w-5" />
            </a>
          </div>
        </div>

        {destacada && (
          <Link
            href={`/propiedad/${destacada.slug}`}
            className="absolute right-4 top-28 hidden rounded-full bg-slate-950/70 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-950 md:block lg:right-8"
          >
            En la foto: {destacada.lugar}, {destacada.precio}
          </Link>
        )}

        <div className="portada-hoja portada-hoja-izq" aria-hidden="true" />
        <div className="portada-hoja portada-hoja-der" aria-hidden="true" />
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <IntentSelector />
      </div>
    </section>
  )
}
