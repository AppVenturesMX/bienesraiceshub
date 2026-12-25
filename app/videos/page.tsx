import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { VideoPlayer } from "@/components/video-player"
import { HubCtaBand } from "@/components/hub-cta-band"
import { SiteFooter } from "@/components/site-footer"
import { FloatingButtons } from "@/components/floating-buttons"
import { brandFont } from "@/lib/fonts"
import { getAllProperties } from "@/lib/properties-db"
import { getVideos } from "@/lib/contenido-db"
import { jsonLdSeguro, SITE_NAME, SITE_URL, urlCompleta } from "@/lib/site"
import { AVISO_ISIS, videoHub, videoPoster, videoSrc } from "@/lib/videos"

export const dynamic = "force-dynamic"

const titulo = `Videos de propiedades en Baja California | ${SITE_NAME}`
const descripcion =
  "Recorre casas y terrenos en Playas de Tijuana y San Antonio del Mar en videos de medio minuto, con Isis, la asesora virtual de Bienes Raíces Hub."

export const metadata: Metadata = {
  title: titulo,
  description: descripcion,
  alternates: { canonical: `${SITE_URL}/videos` },
  openGraph: {
    title: titulo,
    description: descripcion,
    type: "website",
    locale: "es_MX",
    siteName: SITE_NAME,
    url: `${SITE_URL}/videos`,
    images: [{ url: "/media/casa-granizo.jpg", alt: "Isis, asesora virtual de Bienes Raíces Hub" }],
  },
}

export default async function VideosPage() {
  const [propiedades, videos] = await Promise.all([getAllProperties(), getVideos()])
  const lista = videos
    .map((video) => ({ video, propiedad: propiedades.find((p) => p.slug === video.slug) }))
    // Una propiedad vendida deja de anunciarse sola.
    .filter(({ propiedad }) => propiedad?.status !== "vendida")

  const jsonLd = lista.map(({ video }) => ({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: `${video.titulo}, ${video.lugar}`,
    description: video.frase,
    thumbnailUrl: urlCompleta(videoPoster(video)),
    contentUrl: urlCompleta(videoSrc(video)),
    uploadDate: `${video.fecha}T12:00:00-08:00`,
    duration: `PT${video.segundos}S`,
  }))

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSeguro(jsonLd) }} />
      <Navbar mode="media" />
      <main className="bg-slate-950 text-white">
        <section className="mx-auto max-w-6xl px-4 pb-20 pt-32 sm:px-6 sm:pt-44">
          <h1 className={`${brandFont.className} max-w-3xl text-balance text-4xl leading-[1.05] tracking-tight sm:text-6xl`}>
            Conoce la propiedad antes de visitarla.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">
            Isis te la presenta en medio minuto. Si te gusta, agendas tu visita.
          </p>

          <ul className="mt-12 grid gap-x-6 gap-y-14 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
            {lista.map(({ video, propiedad }) => (
              <li key={video.id}>
                <VideoPlayer video={video} className="ring-1 ring-white/15" />
                <h2 className="mt-5 text-2xl font-bold">{video.titulo}</h2>
                <p className="mt-1 text-slate-300">
                  {video.lugar}
                  {propiedad && (
                    <span className="font-semibold text-emerald-400">
                      {" · "}${propiedad.price.toLocaleString("en-US")} {propiedad.currency}
                    </span>
                  )}
                  {propiedad?.status === "apartada" && " · Apartada"}
                </p>
                {propiedad && <Link
                  href={`/propiedad/${video.slug}`}
                  className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-white underline decoration-emerald-400 decoration-2 underline-offset-8 hover:text-emerald-300"
                >
                  Ver fotos y detalles
                  <ArrowRight className="h-4 w-4" />
                </Link>}
              </li>
            ))}
          </ul>
          <p className="mt-14 max-w-2xl text-sm leading-relaxed text-slate-400">{AVISO_ISIS}</p>
        </section>

        <section className="bg-emerald-50 text-slate-900">
          <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-[1fr_minmax(0,300px)] md:gap-16">
            <div>
              <h2 className="text-balance text-3xl font-extrabold leading-tight sm:text-5xl">{videoHub.frase}</h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-700">
                Así te acompañamos en cada paso: eliges, te precalificas sin costo, visitas y cierras.
              </p>
              <Link
                href="/#propiedades"
                className="mt-8 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-emerald-700 px-7 py-3.5 font-bold text-white transition-colors hover:bg-emerald-800"
              >
                Ver propiedades
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <VideoPlayer video={videoHub} className="mx-auto w-full max-w-[300px]" />
          </div>
        </section>
        <HubCtaBand />
      </main>
      <SiteFooter />
      <FloatingButtons />
    </>
  )
}
