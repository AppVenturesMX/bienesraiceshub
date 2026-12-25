import { notFound } from "next/navigation"
import { ArticuloVista } from "@/components/articulo-vista"
import { listarContenido } from "@/lib/contenido-db"

export const dynamic = "force-dynamic"

/** Así se verá el artículo, aunque siga en borrador. Solo se abre con la sesión del panel. */
export default async function VistaPreviaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const c = (await listarContenido("articulos")).find((x) => x.id === decodeURIComponent(id))
  if (!c) notFound()
  return (
    <main className="bg-white">
      <p className="bg-amber-200 px-4 py-3 text-center text-sm font-medium text-amber-950">
        {c.estado === "publicado" ? "Vista previa. Este artículo ya está publicado." : "Vista previa. Este artículo es un borrador y nadie más lo ve."}
      </p>
      <ArticuloVista articulo={c.datos} />
    </main>
  )
}
