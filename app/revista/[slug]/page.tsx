import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { HubCtaBand } from "@/components/hub-cta-band"
import { SiteFooter } from "@/components/site-footer"
import { FloatingButtons } from "@/components/floating-buttons"
import { articuloPorSlug, articulos, fechaLarga, type Bloque } from "@/lib/revista"
import { SITE_NAME, SITE_URL } from "@/lib/site"

type PageProps = { params: Promise<{ slug: string }> }

export const generateStaticParams = () => articulos.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const a = articuloPorSlug((await params).slug)
  if (!a) return {}
  const url = `${SITE_URL}/revista/${a.slug}`
  return {
    title: `${a.titulo} | ${SITE_NAME}`,
    description: a.resumen,
    alternates: { canonical: url },
    openGraph: {
      title: a.titulo,
      description: a.resumen,
      type: "article",
      publishedTime: a.fecha,
      locale: "es_MX",
      siteName: SITE_NAME,
      url,
      images: [{ url: a.imagen.src, alt: a.imagen.alt }],
    },
  }
}

const tituloClass = "text-balance text-2xl font-bold leading-snug text-slate-900 sm:text-3xl"

function VistaBloque({ bloque }: { bloque: Bloque }) {
  if (bloque.tipo === "texto") {
    return (
      <section className="space-y-5">
        {bloque.titulo && <h2 className={tituloClass}>{bloque.titulo}</h2>}
        {bloque.parrafos.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </section>
    )
  }
  if (bloque.tipo === "lista") {
    return (
      <section>
        {bloque.titulo && <h2 className={tituloClass}>{bloque.titulo}</h2>}
        <ul className="mt-5 divide-y divide-emerald-100 border-y border-emerald-100">
          {bloque.puntos.map((p) => {
            const corte = p.indexOf(": ")
            const clave = corte > 0 && corte < 28 ? p.slice(0, corte + 1) : ""
            return (
              <li key={p} className="py-4">
                {clave && <strong className="font-bold text-slate-900">{clave}</strong>}
                {p.slice(clave.length)}
              </li>
            )
          })}
        </ul>
      </section>
    )
  }
  const max = Math.max(...bloque.datos.map((d) => d.valor))
  return (
    <figure className="bg-emerald-50 p-5 sm:p-8">
      <figcaption className="text-lg font-bold leading-snug text-slate-900">{bloque.titulo}</figcaption>
      <dl className="mt-6 space-y-3 text-base">
        {bloque.datos.map((d) => (
          <div key={d.nombre} className="grid grid-cols-[8.5rem_1fr] items-center gap-3 sm:grid-cols-[11rem_1fr]">
            <dt className={`leading-tight ${d.destacado ? "font-bold text-emerald-800" : "text-slate-700"}`}>{d.nombre}</dt>
            <dd className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`h-5 ${d.destacado ? "bg-emerald-600" : "bg-slate-300"}`}
                style={{ width: `calc((100% - 4rem) * ${d.valor / max})` }}
              />
              <span className={`tabular-nums ${d.destacado ? "font-bold text-emerald-800" : "text-slate-700"}`}>
                {d.valor.toFixed(1)}%
              </span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 text-sm leading-relaxed text-slate-600">{bloque.nota}</p>
    </figure>
  )
}

export default async function ArticuloPage({ params }: PageProps) {
  const a = articuloPorSlug((await params).slug)
  if (!a) notFound()

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.titulo,
    description: a.resumen,
    datePublished: a.fecha,
    image: `${SITE_URL}${a.imagen.src}`,
    inLanguage: "es-MX",
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/revista/${a.slug}`,
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar mode="media" />
      <main className="bg-white">
        <article>
          <header className="bg-emerald-950 pb-32 pt-32 text-white sm:pb-48 sm:pt-40">
            <div className="mx-auto max-w-4xl px-4 sm:px-6">
              <Link
                href="/revista"
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-emerald-300 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
                Revista
              </Link>
              <h1 className="mt-4 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl">
                {a.titulo}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-emerald-100">{a.resumen}</p>
              <p className="mt-6 text-sm text-emerald-200">
                {a.seccion}, <time dateTime={a.fecha}>{fechaLarga(a.fecha)}</time>, {a.minutos} min de lectura
              </p>
            </div>
          </header>

          <figure className="mx-auto -mt-20 max-w-5xl px-4 sm:-mt-36 sm:px-6">
            <img src={a.imagen.src} alt={a.imagen.alt} className="aspect-video w-full object-cover" />
            <figcaption className="mt-3 text-sm text-slate-500">
              {a.imagen.pagina ? (
                <a href={a.imagen.pagina} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                  {a.imagen.credito}
                </a>
              ) : (
                a.imagen.credito
              )}
              {a.imagen.licencia && (
                <>
                  {", "}
                  <a
                    href={a.imagen.licencia.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2"
                  >
                    {a.imagen.licencia.nombre}
                  </a>
                </>
              )}
            </figcaption>
          </figure>

          <div className="mx-auto max-w-2xl space-y-12 px-4 py-14 text-lg leading-relaxed text-slate-700 sm:px-6 sm:py-20">
            {a.bloques.map((b, i) => (
              <VistaBloque key={i} bloque={b} />
            ))}

            {(a.fuentes.length > 0 || a.aviso) && (
              <footer className="border-t border-slate-200 pt-6 text-sm leading-relaxed text-slate-600">
                {a.fuentes.map((f) => (
                  <p key={f.url}>
                    Fuente:{" "}
                    <a
                      href={f.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-800 underline underline-offset-2"
                    >
                      {f.nombre}
                    </a>
                  </p>
                ))}
                {a.aviso && <p className="mt-3">{a.aviso}</p>}
              </footer>
            )}
          </div>
        </article>
        <HubCtaBand />
      </main>
      <SiteFooter />
      <FloatingButtons />
    </>
  )
}
