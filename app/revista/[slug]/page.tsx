import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { HubCtaBand } from "@/components/hub-cta-band"
import { SiteFooter } from "@/components/site-footer"
import { FloatingButtons } from "@/components/floating-buttons"
import { ArticuloVista } from "@/components/articulo-vista"
import { getArticulos } from "@/lib/contenido-db"
import { jsonLdSeguro, SITE_NAME, SITE_URL, urlCompleta } from "@/lib/site"

type PageProps = { params: Promise<{ slug: string }> }

export const dynamic = "force-dynamic"

const articuloPorSlug = async (slug: string) => (await getArticulos()).find((a) => a.slug === slug)

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const a = await articuloPorSlug((await params).slug)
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

export default async function ArticuloPage({ params }: PageProps) {
  const a = await articuloPorSlug((await params).slug)
  if (!a) notFound()

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.titulo,
    description: a.resumen,
    datePublished: a.fecha,
    image: urlCompleta(a.imagen.src),
    inLanguage: "es-MX",
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/revista/${a.slug}`,
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSeguro(jsonLd) }} />
      <Navbar mode="media" />
      <main className="bg-white">
        <ArticuloVista articulo={a} />
        <HubCtaBand />
      </main>
      <SiteFooter />
      <FloatingButtons />
    </>
  )
}
