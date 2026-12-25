import type { Metadata } from "next"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { SiteFooter } from "@/components/site-footer"
import { FloatingButtons } from "@/components/floating-buttons"
import { brandFont } from "@/lib/fonts"
import { getArticulos } from "@/lib/contenido-db"
import { fechaLarga } from "@/lib/revista"
import { SITE_NAME, SITE_URL } from "@/lib/site"

export const dynamic = "force-dynamic"

const titulo = `Revista: mercado, guías y vida en la costa | ${SITE_NAME}`
const descripcion =
  "Noticias del mercado inmobiliario de Tijuana, guías para comprar y vender, y temas para vivir mejor en la costa de Baja California."

export const metadata: Metadata = {
  title: titulo,
  description: descripcion,
  alternates: { canonical: `${SITE_URL}/revista` },
  openGraph: {
    title: titulo,
    description: descripcion,
    type: "website",
    locale: "es_MX",
    siteName: SITE_NAME,
    url: `${SITE_URL}/revista`,
    images: [{ url: "/media/revista/fachada-playas.jpg", alt: "Fachada blanca de una casa de dos pisos en Playas de Tijuana" }],
  },
}

export default async function RevistaPage() {
  const [portada, ...resto] = await getArticulos()

  return (
    <>
      <Navbar mode="media" />
      <main className="bg-white text-slate-900">
        <header className="bg-emerald-950 pb-40 pt-32 text-white sm:pb-56 sm:pt-40">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h1 className={`${brandFont.className} text-6xl leading-none tracking-tighter sm:text-[9rem]`}>Revista</h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-emerald-100">
              El mercado de Tijuana, guías claras y la vida cerca del mar.
            </p>
          </div>
        </header>

        <div className="mx-auto -mt-28 max-w-6xl px-4 pb-24 sm:-mt-40 sm:px-6">
          {portada && <article className="group relative grid bg-white shadow-xl shadow-emerald-950/10 lg:grid-cols-[1.35fr_1fr]">
            <img
              src={portada.imagen.src}
              alt={portada.imagen.alt}
              className="aspect-video h-full w-full object-cover"
            />
            <div className="flex flex-col justify-center p-6 sm:p-10">
              <p className="font-semibold text-emerald-700">{portada.seccion}</p>
              <h2 className="mt-3 text-balance text-3xl font-extrabold leading-tight sm:text-4xl">
                <Link
                  href={`/revista/${portada.slug}`}
                  className="decoration-emerald-500 decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
                >
                  {portada.titulo}
                </Link>
              </h2>
              <p className="mt-4 leading-relaxed text-slate-600">{portada.resumen}</p>
              <p className="mt-6 text-sm text-slate-500">
                <time dateTime={portada.fecha}>{fechaLarga(portada.fecha)}</time>, {portada.minutos} min de lectura
              </p>
            </div>
          </article>}

          <div className="mt-16 grid gap-x-10 gap-y-14 md:grid-cols-2">
            {resto.map((a) => (
              <article key={a.slug} className="group relative">
                <img src={a.imagen.src} alt={a.imagen.alt} loading="lazy" className="aspect-video w-full object-cover" />
                <p className="mt-5 font-semibold text-emerald-700">{a.seccion}</p>
                <h2 className="mt-2 text-balance text-2xl font-bold leading-snug">
                  <Link
                    href={`/revista/${a.slug}`}
                    className="decoration-emerald-500 decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
                  >
                    {a.titulo}
                  </Link>
                </h2>
                <p className="mt-3 leading-relaxed text-slate-600">{a.resumen}</p>
                <p className="mt-4 text-sm text-slate-500">
                  <time dateTime={a.fecha}>{fechaLarga(a.fecha)}</time>, {a.minutos} min de lectura
                </p>
              </article>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
      <FloatingButtons />
    </>
  )
}
