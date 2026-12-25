import Link from "next/link"
import { brandFont } from "@/lib/fonts"
import type { Property } from "@/lib/properties"

function Precio({ property }: { property: Property }) {
  return (
    <p className="w-fit rounded-full bg-white px-4 py-2 text-lg font-extrabold tabular-nums text-slate-900 shadow-lg">
      ${property.price.toLocaleString("en-US")}{" "}
      <span className="text-sm font-semibold text-emerald-700">{property.currency}</span>
    </p>
  )
}

/** Propiedad destacada: póster con el titular sobre la foto. */
export function FeaturedPropertyCard({ property }: { property: Property }) {
  return (
    <Link href={`/propiedad/${property.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-slate-800 sm:aspect-[16/10] md:aspect-[3/5] lg:aspect-[4/5]">
        <img
          src={property.heroImage.src}
          alt={property.heroImage.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 via-45% to-transparent to-80%" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 p-5 text-white lg:p-7">
          <p className="text-sm font-semibold text-white">{property.locationBadge}</p>
          <h3
            className={`${brandFont.className} mb-5 mt-2 text-balance text-4xl leading-[1.02] tracking-tight md:text-2xl lg:text-4xl xl:text-[2.6rem]`}
          >
            {property.titleHook || property.title}
          </h3>
          <Precio property={property} />
        </div>
      </div>
      {property.titleHook && (
        <p className="mt-5 text-pretty font-medium leading-relaxed text-slate-700">{property.title}</p>
      )}
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">{property.description}</p>
    </Link>
  )
}

export function PropertyCard({ property }: { property: Property }) {
  return (
    <Link href={`/propiedad/${property.slug}`} className="group block">
      <div className="relative aspect-[5/4] overflow-hidden rounded-3xl bg-slate-200">
        <img
          src={property.heroImage.src}
          alt={property.heroImage.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
        />
        <div className="absolute bottom-4 left-4">
          <Precio property={property} />
        </div>
      </div>
      <p className="mt-5 text-sm font-semibold text-emerald-700">{property.locationBadge}</p>
      <h3
        className={`${brandFont.className} mt-1.5 text-balance text-2xl leading-tight tracking-tight text-slate-900 decoration-emerald-500 decoration-2 underline-offset-4 group-hover:underline`}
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
