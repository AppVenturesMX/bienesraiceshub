import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { HubHero } from "@/components/hub-hero"
import { HubTrustBar } from "@/components/hub-trust-bar"
import { HubWhyUs } from "@/components/hub-why-us"
import { HubHowItWorks } from "@/components/hub-how-it-works"
import { HubMedia } from "@/components/hub-media"
import { HubCtaBand } from "@/components/hub-cta-band"
import { FeaturedPropertyCard, PropertyCard } from "@/components/property-card"
import { Reveal } from "@/components/reveal"
import { SiteFooter } from "@/components/site-footer"
import { FloatingButtons } from "@/components/floating-buttons"
import { GENERAL_WHATSAPP_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, WHATSAPP_NUMBER } from "@/lib/site"
import { brandFont } from "@/lib/fonts"
import { getArticulos, getVideos } from "@/lib/contenido-db"
import { getAllProperties, getHeroMosaicImages } from "@/lib/properties-db"

export const dynamic = "force-dynamic"

// El home heredaba su metadata del layout sin imagen de Open Graph (og:image
// ausente, confirmado en vivo — ver claude/estrategia-seo-google-oct-2026.md
// sección 3). Se usa la primera foto del mosaico del hero, que ya se arma
// aquí mismo con getHeroMosaicImages, en vez de depender de un asset estático
// nuevo.
export async function generateMetadata(): Promise<Metadata> {
  const properties = await getAllProperties()
  const [firstMosaicImage] = getHeroMosaicImages(properties, 1)

  return {
    alternates: {
      canonical: SITE_URL,
    },
    openGraph: firstMosaicImage
      ? {
          title: SITE_NAME,
          description: SITE_DESCRIPTION,
          type: "website",
          locale: "es_MX",
          siteName: SITE_NAME,
          url: SITE_URL,
          images: [{ url: firstMosaicImage.src, alt: firstMosaicImage.alt }],
        }
      : undefined,
  }
}

// Las tres que abren el directorio, en este orden. Para cambiar una, basta con poner su slug.
const DESTACADAS = ["granizo-playas-tijuana", "arrecife-san-antonio-del-mar", "terreno-209m2-playas-de-tijuana"]

export default async function Page() {
  const [properties, todosLosVideos, articulos] = await Promise.all([getAllProperties(), getVideos(), getArticulos()])
  // Una propiedad vendida deja de anunciarse sola.
  const videos = todosLosVideos.filter((v) => properties.find((p) => p.slug === v.slug)?.status !== "vendida")
  const destacadas = DESTACADAS.flatMap((slug) => properties.find((p) => p.slug === slug) ?? [])
  const otras = properties.filter((p) => !DESTACADAS.includes(p.slug))
  // La foto de portada es de Casa Arrecife; su precio y su estado salen de la base de datos.
  const arrecife = properties.find((p) => p.slug === "arrecife-san-antonio-del-mar")
  const destacada =
    arrecife && arrecife.status !== "vendida" && arrecife.status !== "apartada"
      ? {
          slug: arrecife.slug,
          lugar: "San Antonio del Mar",
          precio: `$${arrecife.price.toLocaleString("en-US")} ${arrecife.currency}`,
        }
      : undefined

  // Datos estructurados (schema.org/JSON-LD) a nivel de negocio — ayuda a
  // que Google y los motores de IA identifiquen a Bienes Raíces Hub como
  // una agencia inmobiliaria con zona de servicio en Baja California.
  // Ver claude/estrategia-seo-google-oct-2026.md, secciones 1 y 6.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Baja California, México",
    },
    telephone: `+${WHATSAPP_NUMBER}`,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar mode="hub" />
      <main>
        <HubHero destacada={destacada} />
        <HubTrustBar />

        <HubWhyUs />

        <section id="propiedades" className="scroll-mt-20 bg-slate-50 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className={`${brandFont.className} text-balance text-4xl leading-[1.02] tracking-tight sm:text-6xl text-slate-900`}>
              Propiedades disponibles
            </h2>
            <p className="mt-5 max-w-xl text-lg text-slate-600">
              Selecciona la que más te interese y tu asesor te contacta de inmediato.
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-7xl gap-x-6 gap-y-12 px-4 sm:px-6 md:grid-cols-3">
            {destacadas.map((p) => (
              <Reveal key={p.slug}>
                <FeaturedPropertyCard property={p} />
              </Reveal>
            ))}
          </div>
          <div className="mx-auto mt-16 grid max-w-7xl gap-x-6 gap-y-14 px-4 sm:grid-cols-2 sm:px-6 lg:mt-20 lg:grid-cols-3">
            {otras.map((p) => (
              <Reveal key={p.slug}>
                <PropertyCard property={p} />
              </Reveal>
            ))}
          </div>
        </section>

        <HubMedia videos={videos} articulos={articulos} />

        <section className="bg-emerald-400 py-16 text-emerald-950 sm:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.4fr_auto] lg:gap-16">
            <div>
              <h2 className={`${brandFont.className} text-balance text-4xl leading-[1.02] tracking-tight sm:text-5xl`}>
                ¿No encontraste lo que buscas?
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed">
                Cuéntale a tu asesor qué necesitas, ya sea que estés buscando una propiedad en otra
                zona, vender tu propiedad o rentar, y te contacta directo.
              </p>
            </div>
            <a
              href={GENERAL_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 items-center justify-center justify-self-start rounded-full bg-emerald-950 px-8 text-lg font-bold text-white transition-colors hover:bg-slate-950 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-emerald-950"
            >
              Escríbele a tu asesor
            </a>
          </div>
        </section>

        <HubHowItWorks />

        <HubCtaBand />
      </main>
      <SiteFooter />
      <FloatingButtons />
    </>
  )
}
