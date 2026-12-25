import type { MetadataRoute } from "next"
import { getArticulos } from "@/lib/contenido-db"
import { SITE_URL } from "@/lib/site"
import { getAllProperties } from "@/lib/properties-db"

// Sitemap dinámico — se regenera solo con cada alta/baja de propiedad
// desde el panel (la fuente es la misma tabla Postgres que lee el sitio
// público). Ver claude/estrategia-seo-google-oct-2026.md, sección 1.
export const dynamic = "force-dynamic"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [properties, articulos] = await Promise.all([getAllProperties(), getArticulos()])

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${SITE_URL}/nosotros`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/videos`,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/revista`,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...articulos.map((a) => ({
      url: `${SITE_URL}/revista/${a.slug}`,
      lastModified: a.fecha,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ]

  const propertyRoutes: MetadataRoute.Sitemap = properties.map((property) => ({
    url: `${SITE_URL}/propiedad/${property.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }))

  return [...staticRoutes, ...propertyRoutes]
}
