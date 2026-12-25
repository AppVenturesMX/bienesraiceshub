"use client"

import { useEffect, useState } from "react"
import {
  archivoClass, botonClass, botonPrincipalClass, Campo, campoClass, hoy, leerVideo, ListaContenido, prepararFoto, subir, useContenido,
} from "@/components/admin-contenido"
import type { Estado } from "@/lib/contenido-db"
import { duracion, MAX_VIDEO_MB, videoPoster, videoSrc, type HubVideo } from "@/lib/videos"

type Propiedad = { slug: string; title: string; titleHook?: string; locationBadge: string }
type Editando = { id: string | null; estado: Estado; datos: HubVideo }

const nuevo = (): Editando => ({
  id: null,
  estado: "borrador",
  datos: { id: "", titulo: "", lugar: "", frase: "", segundos: 0, fecha: hoy() },
})
/** Los primeros videos no traen la ruta escrita: se completa para poder guardarlos. */
const completo = (v: HubVideo): HubVideo => ({ ...v, src: videoSrc(v), poster: videoPoster(v), fecha: v.fecha ?? hoy() })

export default function AdminVideosPage() {
  const { items, error, guardar, borrar } = useContenido<HubVideo>("videos")
  const [editando, setEditando] = useState<Editando | null>(null)

  if (editando)
    return <Formulario inicial={editando} guardar={guardar} cerrar={() => setEditando(null)} />

  return (
    <main className="mx-auto max-w-5xl px-6 pb-32 pt-10">
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Videos</h1>
          <p className="mt-1 text-sm text-neutral-600">Salen en la página de Videos, en el inicio y en su propiedad.</p>
        </div>
        <button type="button" className={botonPrincipalClass} onClick={() => setEditando(nuevo())}>
          Agregar video
        </button>
      </div>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      {!items && !error && <p className="text-sm text-neutral-600">Cargando…</p>}
      {items?.length === 0 && <p className="text-neutral-600">Todavía no hay videos. Agrega el primero.</p>}
      {items && items.length > 0 && (
        <ListaContenido
          items={items}
          fila={(v) => ({ foto: videoPoster(v), titulo: v.titulo, detalle: `${v.lugar}, ${duracion(v.segundos)}` })}
          onEditar={(c) => setEditando({ ...c, datos: completo(c.datos) })}
          guardar={(id, estado, v) => guardar(id, estado, completo(v))}
          borrar={borrar}
        />
      )}
    </main>
  )
}

function Formulario({
  inicial,
  guardar,
  cerrar,
}: {
  inicial: Editando
  guardar: (id: string | null, estado: Estado, datos: unknown) => Promise<string>
  cerrar: () => void
}) {
  const [d, setD] = useState(inicial.datos)
  const [video, setVideo] = useState<File | null>(null)
  const [portada, setPortada] = useState<Blob | null>(null)
  const [portadaPropia, setPortadaPropia] = useState(false)
  const [vistaPortada, setVistaPortada] = useState(inicial.datos.poster ?? "")
  const [aviso, setAviso] = useState("")
  const [error, setError] = useState("")
  const [paso, setPaso] = useState("")
  const [propiedades, setPropiedades] = useState<Propiedad[]>([])
  const cambia = (c: Partial<HubVideo>) => setD((x) => ({ ...x, ...c }))
  const publicado = inicial.estado === "publicado"

  useEffect(() => {
    fetch("/api/admin/properties")
      .then((r) => r.json())
      .then((r) => setPropiedades(r.properties ?? []))
      .catch(() => {})
  }, [])
  useEffect(() => {
    if (!portada) return
    const u = URL.createObjectURL(portada)
    setVistaPortada(u)
    return () => URL.revokeObjectURL(u)
  }, [portada])

  const elegirVideo = async (f?: File) => {
    if (!f) return
    setError("")
    setAviso("")
    const mb = f.size / 1024 / 1024
    if (mb > MAX_VIDEO_MB)
      return setError(`Este video pesa ${Math.round(mb)} MB y el máximo es de ${MAX_VIDEO_MB} MB. Expórtalo más ligero (720 x 1280 es suficiente) y vuelve a elegirlo.`)
    setPaso("Revisando el video…")
    try {
      const r = await leerVideo(f)
      setVideo(f)
      cambia({ segundos: r.segundos, src: undefined })
      if (!portadaPropia) {
        setPortada(r.portada)
        cambia({ poster: undefined })
      }
      if (!r.vertical) setAviso("Este video es horizontal. En el sitio se muestra vertical, así que se recortarán los lados.")
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setPaso("")
    }
  }

  const elegirPortada = async (f?: File) => {
    if (!f) return
    setError("")
    try {
      setPortada(await prepararFoto(f))
      setPortadaPropia(true)
      cambia({ poster: undefined })
    } catch (e) {
      setError((e as Error).message)
    }
  }

  const enviar = async (estado: Estado) => {
    setError("")
    if (!video && !d.src) return setError("Falta elegir el video.")
    try {
      const datos = { ...d }
      if (!datos.src) {
        setPaso("Subiendo el video…")
        datos.src = await subir("videos", video!, (p) => setPaso(`Subiendo el video… ${p}%`))
        cambia({ src: datos.src })
      }
      if (!datos.poster) {
        setPaso("Subiendo la portada…")
        datos.poster = await subir("fotos", portada!)
        cambia({ poster: datos.poster })
      }
      setPaso("Guardando…")
      await guardar(inicial.id, estado, datos)
      cerrar()
    } catch (e) {
      setError((e as Error).message)
      setPaso("")
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-6 pb-32 pt-10">
      <h1 className="mb-8 text-2xl font-semibold">{inicial.id ? "Editar video" : "Agregar video"}</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          void enviar(((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value as Estado)
        }}
        className="grid gap-10 md:grid-cols-[240px_1fr]"
      >
        <div className="space-y-4">
          <div className="aspect-[9/16] w-full max-w-60 overflow-hidden rounded bg-neutral-200">
            {vistaPortada && <img src={vistaPortada} alt="Portada del video" className="h-full w-full object-cover" />}
          </div>
          <Campo etiqueta="Video" ayuda={`Vertical, en MP4, de hasta ${MAX_VIDEO_MB} MB.`}>
            <input type="file" accept="video/mp4" disabled={!!paso} onChange={(e) => void elegirVideo(e.target.files?.[0])} className={archivoClass} />
          </Campo>
          <Campo etiqueta="Portada (opcional)" ayuda="Si no eliges una, se toma del video.">
            <input type="file" accept="image/jpeg,image/png,image/webp" disabled={!!paso} onChange={(e) => void elegirPortada(e.target.files?.[0])} className={archivoClass} />
          </Campo>
        </div>

        <div className="space-y-5">
          <Campo etiqueta="Propiedad" ayuda="El precio se toma solo de la propiedad. Si se vende, el video deja de anunciarse.">
            <select value={d.slug ?? ""} onChange={(e) => cambia({ slug: e.target.value || undefined })} className={campoClass}>
              <option value="">Ninguna, es un video general</option>
              {d.slug && !propiedades.some((p) => p.slug === d.slug) && <option value={d.slug}>{d.slug}</option>}
              {propiedades.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.locationBadge}: {p.title}
                </option>
              ))}
            </select>
          </Campo>
          <Campo etiqueta="Título" ayuda="Ejemplo: Casa Granizo">
            <input required maxLength={80} value={d.titulo} onChange={(e) => cambia({ titulo: e.target.value })} className={campoClass} />
          </Campo>
          <Campo etiqueta="Lugar" ayuda="Ejemplo: Playas de Tijuana">
            <input required maxLength={80} value={d.lugar} onChange={(e) => cambia({ lugar: e.target.value })} className={campoClass} />
          </Campo>
          <Campo etiqueta="Frase" ayuda="Se ve grande junto al video. Ejemplo: Imagina empezar el día caminando al mar.">
            <input required maxLength={140} value={d.frase} onChange={(e) => cambia({ frase: e.target.value })} className={campoClass} />
          </Campo>
          <Campo etiqueta="Fecha">
            <input type="date" required value={d.fecha ?? ""} onChange={(e) => cambia({ fecha: e.target.value })} className={`${campoClass} max-w-52`} />
          </Campo>
          <label className="flex min-h-11 items-center gap-3 text-sm">
            <input type="checkbox" checked={!d.sinIsis} onChange={(e) => cambia({ sinIsis: !e.target.checked })} className="h-5 w-5 accent-emerald-700" />
            Isis aparece en el video. Se mostrará el aviso de que es una asesora virtual.
          </label>

          {aviso && <p className="text-sm text-amber-800">{aviso}</p>}
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <p aria-live="polite" className="text-sm text-neutral-700">{paso}</p>
          <div className="flex flex-wrap gap-3">
            <button type="submit" value="publicado" disabled={!!paso} className={botonPrincipalClass}>
              {publicado ? "Guardar cambios" : "Publicar"}
            </button>
            {!publicado && (
              <button type="submit" value="borrador" disabled={!!paso} className={botonClass}>
                Guardar borrador
              </button>
            )}
            <button type="button" disabled={!!paso} onClick={cerrar} className={botonClass}>
              Cancelar
            </button>
          </div>
        </div>
      </form>
    </main>
  )
}
