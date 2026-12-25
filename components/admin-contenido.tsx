"use client"

import { useCallback, useEffect, useState, type ReactNode } from "react"
import { upload } from "@vercel/blob/client"
import type { Contenido, Estado } from "@/lib/contenido-db"

// Piezas que comparten los apartados Videos y Revista del panel.

export const campoClass =
  "w-full rounded border border-neutral-300 bg-white px-3 py-2 text-base outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
export const botonClass =
  "inline-flex min-h-11 items-center justify-center rounded border border-neutral-300 bg-white px-4 text-sm font-medium hover:bg-neutral-50 disabled:opacity-50"
export const botonPrincipalClass =
  "inline-flex min-h-11 items-center justify-center rounded bg-emerald-700 px-5 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"

export const archivoClass =
  "w-full text-sm file:mr-3 file:min-h-11 file:cursor-pointer file:rounded file:border file:border-solid file:border-neutral-300 file:bg-white file:px-4 file:text-sm file:font-medium"

export const hoy = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Tijuana" })

export function Campo({ etiqueta, ayuda, children }: { etiqueta: string; ayuda?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">{etiqueta}</span>
      {children}
      {ayuda && <span className="mt-1 block text-sm text-neutral-600">{ayuda}</span>}
    </label>
  )
}

async function pedir(url: string, init?: RequestInit) {
  let res: Response
  try {
    res = await fetch(url, init)
  } catch {
    throw new Error("No hay conexión con el servidor. Revisa tu internet e intenta de nuevo.")
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || "Algo falló. Intenta de nuevo.")
  return data
}

export function useContenido<T>(tipo: "videos" | "articulos") {
  const [items, setItems] = useState<Contenido<T>[] | null>(null)
  const [error, setError] = useState("")
  const url = `/api/admin/contenido/${tipo}`

  const cargar = useCallback(async () => {
    try {
      setItems((await pedir(url)).contenido)
    } catch (e) {
      setError((e as Error).message)
    }
  }, [url])
  useEffect(() => void cargar(), [cargar])

  const guardar = async (id: string | null, estado: Estado, datos: unknown): Promise<string> => {
    const r = await pedir(id ? `${url}/${encodeURIComponent(id)}` : url, {
      method: id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ estado, datos }),
    })
    await cargar()
    return r.id
  }
  const borrar = async (id: string) => {
    await pedir(`${url}/${encodeURIComponent(id)}`, { method: "DELETE" })
    await cargar()
  }
  return { items, error, guardar, borrar }
}

/** Lista con editar, publicar u ocultar, y borrar. */
export function ListaContenido<T>({
  items,
  fila,
  onEditar,
  guardar,
  borrar,
  extra,
}: {
  items: Contenido<T>[]
  fila: (d: T) => { foto: string; titulo: string; detalle: string }
  onEditar: (c: Contenido<T>) => void
  guardar: (id: string, estado: Estado, datos: T) => Promise<unknown>
  borrar: (id: string) => Promise<unknown>
  extra?: (c: Contenido<T>) => ReactNode
}) {
  const [ocupado, setOcupado] = useState("")
  const [error, setError] = useState("")

  const hacer = async (id: string, accion: () => Promise<unknown>) => {
    setOcupado(id)
    setError("")
    try {
      await accion()
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setOcupado("")
    }
  }

  return (
    <>
      {error && <p role="alert" className="mb-4 text-sm text-red-700">{error}</p>}
      <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
        {items.map((c) => {
          const f = fila(c.datos)
          const publicado = c.estado === "publicado"
          return (
            <li key={c.id} className="flex flex-wrap items-center gap-4 py-4">
              <img src={f.foto} alt="" className="h-20 w-20 shrink-0 rounded object-cover" />
              <div className="min-w-0 flex-1 basis-52">
                <p className="font-medium">{f.titulo}</p>
                <p className="mt-0.5 text-sm text-neutral-600">{f.detalle}</p>
                <p className={`mt-1 text-sm font-medium ${publicado ? "text-emerald-700" : "text-amber-700"}`}>
                  {publicado ? "Publicado" : "Borrador: nadie más lo ve"}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" className={botonClass} disabled={!!ocupado} onClick={() => onEditar(c)}>
                  Editar
                </button>
                {extra?.(c)}
                <button
                  type="button"
                  className={botonClass}
                  disabled={!!ocupado}
                  onClick={() => hacer(c.id, () => guardar(c.id, publicado ? "borrador" : "publicado", c.datos))}
                >
                  {publicado ? "Ocultar" : "Publicar"}
                </button>
                <button
                  type="button"
                  className={`${botonClass} text-red-700`}
                  disabled={!!ocupado}
                  onClick={() => {
                    if (window.confirm(`¿Borrar "${f.titulo}"? También se borran sus archivos y no se puede deshacer. Si solo quieres quitarlo del sitio, usa Ocultar.`))
                      void hacer(c.id, () => borrar(c.id))
                  }}
                >
                  {ocupado === c.id ? "Un momento…" : "Borrar"}
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </>
  )
}

const aJpeg = (fuente: CanvasImageSource, ancho: number, alto: number, max: number) => {
  const escala = Math.min(1, max / Math.max(ancho, alto))
  const canvas = document.createElement("canvas")
  canvas.width = Math.round(ancho * escala)
  canvas.height = Math.round(alto * escala)
  canvas.getContext("2d")!.drawImage(fuente, 0, 0, canvas.width, canvas.height)
  return new Promise<Blob>((ok, no) =>
    canvas.toBlob((b) => (b ? ok(b) : no(new Error("No se pudo preparar la imagen."))), "image/jpeg", 0.85),
  )
}

/** Reduce la foto antes de subirla: pesa menos y la página carga más rápido. */
export async function prepararFoto(archivo: File) {
  const img = await createImageBitmap(archivo).catch(() => {
    throw new Error("No se pudo abrir la foto. Usa una imagen JPG, PNG o WebP.")
  })
  return aJpeg(img, img.width, img.height, 1600)
}

/** Lee la duración y toma un cuadro del video para usarlo como portada. */
export async function leerVideo(archivo: File) {
  const v = document.createElement("video")
  v.muted = true
  v.playsInline = true
  v.preload = "auto"
  v.src = URL.createObjectURL(archivo)
  const espera = (evento: string) =>
    new Promise<void>((ok, no) => {
      const falla = () => no(new Error("Este video no se puede abrir en el navegador. Expórtalo como MP4 (H.264) y vuelve a elegirlo."))
      const reloj = setTimeout(falla, 20000)
      v.addEventListener(evento, () => (clearTimeout(reloj), ok()), { once: true })
      v.addEventListener("error", () => (clearTimeout(reloj), falla()), { once: true })
    })
  try {
    await espera("loadeddata")
    if (!v.videoWidth) throw new Error("Este video no trae imagen que el navegador pueda mostrar. Expórtalo como MP4 (H.264).")
    const listo = espera("seeked")
    v.currentTime = Math.min(1, v.duration / 2)
    await listo
    return {
      segundos: Math.max(1, Math.round(v.duration)),
      vertical: v.videoHeight > v.videoWidth,
      portada: await aJpeg(v, v.videoWidth, v.videoHeight, 1280),
    }
  } finally {
    URL.revokeObjectURL(v.src)
  }
}

export async function subir(carpeta: "videos" | "fotos", archivo: Blob, avance?: (p: number) => void) {
  const video = carpeta === "videos"
  try {
    const r = await upload(`contenido/${carpeta}/${Date.now()}.${video ? "mp4" : "jpg"}`, archivo, {
      access: "public",
      handleUploadUrl: "/api/admin/upload-media",
      contentType: video ? "video/mp4" : "image/jpeg",
      onUploadProgress: avance && ((e) => avance(Math.round(e.percentage))),
    })
    return r.url
  } catch (e) {
    console.error(e)
    throw new Error(`No se pudo subir ${video ? "el video" : "la foto"}. Revisa tu internet e intenta de nuevo; lo que escribiste sigue aquí.`)
  }
}
