import Link from "next/link"
import { brandFont } from "@/lib/fonts"
import type { Property } from "@/lib/properties"

/** `grande`: para las primeras propiedades del directorio, con foto y titular mayores. */
export function PropertyCard({ property, grande = false }: { property: Property; grande?: boolean }) {
  return (
    <Link href={`/propiedad/${property.slug}`} className="group block">
      <div className={`relative overflow-hidden rounded-3xl bg-slate-200 ${grande ? "aspect-[4/3]" : "aspect-[5/4]"}`}>
        <img
          src={property.heroImage.src}
          alt={property.heroImage.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
        />
        <p className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-2 text-lg font-extrabold tabular-nums text-slate-900 shadow-lg">
          ${property.price.toLocaleString("en-US")}{" "}
          <span className="text-sm font-semibold text-emerald-700">{property.currency}</span>
        </p>
      </div>
      <p className="mt-5 text-sm font-semibold text-emerald-700">{property.locationBadge}</p>
      <h3
        className={`${brandFont.className} mt-1.5 text-balance leading-tight tracking-tight text-slate-900 decoration-emerald-500 decoration-2 underline-offset-4 group-hover:underline ${
          grande ? "text-3xl sm:text-4xl" : "text-2xl"
        }`}
      >
        {property.titleHook || property.title}
      </h3>
      {property.titleHook && (
        <p className="mt-2.5 text-pretty font-medium leading-relaxed text-slate-700">{property.title}</p>
      )}
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">{property.description}</p>
    </Link>
  )
}
