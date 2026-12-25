import { cache } from "react"
import { neon } from "@neondatabase/serverless"
import { videos as videosIniciales, type HubVideo } from "@/lib/videos"
import { articulos as articulosIniciales, type Articulo } from "@/lib/revista"

// Videos y artículos que se administran desde el panel (/admin/videos y
// /admin/revista). Los primeros vienen en el código (lib/videos.ts y
// lib/revista.ts); al editarlos, ocultarlos o borrarlos en el panel, la fila de
// la base de datos manda sobre la versión del código.
//
// Las tablas se crean solas la primera vez que se guarda algo. No tocan `properties`.

const TABLAS = { videos: "hub_videos", articulos: "hub_articulos" } as const

export type TipoContenido = keyof typeof TABLAS
export type Estado = "publicado" | "borrador"
export type Contenido<T> = { id: string; estado: Estado; datos: T }
type Datos = { videos: HubVideo; articulos: Articulo }
type Fila = { id: string; estado: Estado | "borrado"; datos: unknown }

export const esTipo = (t: string): t is TipoContenido => Object.hasOwn(TABLAS, t)

const iniciales: { [K in TipoContenido]: Contenido<Datos[K]>[] } = {
  videos: videosIniciales.map((v) => ({ id: v.id, estado: "publicado", datos: v })),
  articulos: articulosIniciales.map((a) => ({ id: a.slug, estado: "publicado", datos: a })),
}

function conexion() {
  if (!process.env.POSTGRES_URL) throw new Error("No hay base de datos conectada.")
  return neon(process.env.POSTGRES_URL)
}

async function leerFilas(tipo: TipoContenido): Promise<Fila[]> {
  if (!process.env.POSTGRES_URL) return []
  try {
    return (await conexion().query(`SELECT id, estado, datos FROM ${TABLAS[tipo]} ORDER BY creado DESC`)) as Fila[]
  } catch (error) {
    // 42P01: la tabla todavía no existe porque nadie ha guardado nada en el panel.
    if ((error as { code?: string }).code === "42P01") return []
    throw error
  }
}

/** Todo lo que ve el panel, borradores incluidos. Lo más reciente va primero. */
export async function listarContenido<K extends TipoContenido>(tipo: K): Promise<Contenido<Datos[K]>[]> {
  const filas = await leerFilas(tipo)
  const porId = new Map(filas.map((f) => [f.id, f]))
  const deCodigo = new Set(iniciales[tipo].map((i) => i.id))
  const todo = [...filas.filter((f) => !deCodigo.has(f.id)), ...iniciales[tipo].map((i) => porId.get(i.id) ?? i)]
  return (todo.filter((f) => f.estado !== "borrado") as Contenido<Datos[K]>[]).sort((a, b) =>
    (b.datos.fecha ?? "").localeCompare(a.datos.fecha ?? ""),
  )
}

const publicados = async <K extends TipoContenido>(tipo: K) =>
  (await listarContenido(tipo)).filter((c) => c.estado === "publicado").map((c) => c.datos)

export const getVideos = cache(() => publicados("videos"))
export const getArticulos = cache(() => publicados("articulos"))

/** Devuelve un id libre: "casa-verona", "casa-verona-2"… Los borrados del código también cuentan como ocupados. */
export async function idLibre(tipo: TipoContenido, base: string) {
  const ocupados = new Set([...(await leerFilas(tipo)), ...iniciales[tipo]].map((f) => f.id))
  let id = base
  for (let n = 2; ocupados.has(id); n++) id = `${base}-${n}`
  return id
}

export async function guardarContenido(tipo: TipoContenido, id: string, estado: Fila["estado"], datos: unknown) {
  const sql = conexion()
  const tabla = TABLAS[tipo]
  await sql.query(
    `CREATE TABLE IF NOT EXISTS ${tabla} (id TEXT PRIMARY KEY, estado TEXT NOT NULL, datos JSONB NOT NULL, creado TIMESTAMPTZ NOT NULL DEFAULT now())`,
  )
  await sql.query(
    `INSERT INTO ${tabla} (id, estado, datos) VALUES ($1, $2, $3::jsonb) ON CONFLICT (id) DO UPDATE SET estado = EXCLUDED.estado, datos = EXCLUDED.datos`,
    [id, estado, JSON.stringify(datos)],
  )
}

export async function borrarContenido(tipo: TipoContenido, id: string) {
  // Lo que viene en el código no se puede quitar de ahí: se marca como borrado.
  if (iniciales[tipo].some((i) => i.id === id)) return guardarContenido(tipo, id, "borrado", {})
  await conexion().query(`DELETE FROM ${TABLAS[tipo]} WHERE id = $1`, [id])
}
