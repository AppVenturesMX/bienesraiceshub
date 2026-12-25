import type { Estado, TipoContenido } from "@/lib/contenido-db"
import type { HubVideo } from "@/lib/videos"
import { SECCIONES, type Articulo, type Bloque } from "@/lib/revista"

// Revisa y limpia lo que llega del panel: solo pasan los campos conocidos.

class Falta extends Error {}

const texto = (v: unknown, nombre: string, max: number) => {
  const t = typeof v === "string" ? v.trim() : ""
  if (!t) throw new Falta(`Falta ${nombre}.`)
  if (t.length > max) throw new Falta(`Acorta ${nombre}: el máximo es de ${max} letras.`)
  return t
}
const opcional = (v: unknown, nombre: string, max: number) =>
  typeof v === "string" && v.trim() ? texto(v, nombre, max) : undefined
const lista = (v: unknown) => (Array.isArray(v) ? v : [])
const objeto = (v: unknown) => (v && typeof v === "object" ? (v as Record<string, unknown>) : {})

const fecha = (v: unknown) => {
  const f = texto(v, "la fecha", 10)
  const d = new Date(`${f}T12:00:00Z`)
  if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== f) throw new Falta("Revisa la fecha.")
  return f
}
const enlace = (v: unknown, nombre: string) => {
  const u = texto(v, nombre, 1000)
  if (!/^https?:\/\/[^\s]+\.[^\s]+$/i.test(u)) throw new Falta(`Revisa ${nombre}: debe empezar con https://`)
  return u
}
/** Solo archivos subidos desde el panel o los que ya vienen con el sitio. */
export const esArchivoSubido = (u: unknown): u is string =>
  typeof u === "string" && /^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\/contenido\/[^\s]+$/i.test(u)
const archivo = (v: unknown, nombre: string) => {
  if (esArchivoSubido(v) || (typeof v === "string" && /^\/media\/[\w/-]+\.\w+$/.test(v))) return v as string
  throw new Falta(`Falta subir ${nombre}.`)
}

function video(d: Record<string, unknown>): Omit<HubVideo, "id"> {
  const segundos = Math.round(Number(d.segundos))
  if (!(segundos > 0 && segundos <= 3600)) throw new Falta("No se pudo leer la duración del video. Vuelve a subirlo.")
  return {
    titulo: texto(d.titulo, "el título", 80),
    lugar: texto(d.lugar, "el lugar", 80),
    frase: texto(d.frase, "la frase", 140),
    src: archivo(d.src, "el video"),
    poster: archivo(d.poster, "la portada"),
    segundos,
    fecha: fecha(d.fecha),
    slug: opcional(d.slug, "la propiedad", 200),
    sinIsis: d.sinIsis === true || undefined,
  }
}

function bloque(v: unknown): Bloque {
  const b = objeto(v)
  const titulo = opcional(b.titulo, "el subtítulo", 140)
  if (b.tipo === "lista") {
    const puntos = lista(b.puntos).map((p) => texto(p, "un punto de la lista", 1000))
    if (!puntos.length) throw new Falta("Hay una lista vacía. Escríbela o quítala.")
    return { tipo: "lista", titulo, puntos }
  }
  if (b.tipo === "barras") {
    const datos = lista(b.datos).map((x) => {
      const o = objeto(x)
      // JSON convierte NaN en null: sin esta revisión, una línea sin número pasaría como 0.
      const valor = typeof o.valor === "number" ? o.valor : Number.NaN
      if (!Number.isFinite(valor) || valor < 0) throw new Falta("En la gráfica, cada línea lleva un nombre y un número. Ejemplo: Tijuana: 8.9")
      return { nombre: texto(o.nombre, "un nombre en la gráfica", 60), valor, destacado: o.destacado === true || undefined }
    })
    if (!datos.some((x) => x.valor > 0)) throw new Falta("Hay una gráfica vacía. Escríbela o quítala.")
    return { tipo: "barras", titulo: texto(b.titulo, "el título de la gráfica", 140), nota: texto(b.nota, "la nota con la fuente de la gráfica", 400), datos }
  }
  const parrafos = lista(b.parrafos).map((p) => texto(p, "un párrafo", 5000))
  if (!parrafos.length) throw new Falta("Hay un texto vacío. Escríbelo o quítalo.")
  return { tipo: "texto", titulo, parrafos }
}

function articulo(d: Record<string, unknown>): Omit<Articulo, "slug"> {
  const img = objeto(d.imagen)
  const lic = objeto(img.licencia)
  const bloques = lista(d.bloques).map(bloque)
  if (!bloques.length) throw new Falta("Falta el texto del artículo.")
  const seccion = SECCIONES.find((s) => s === d.seccion)
  if (!seccion) throw new Falta("Elige una sección.")
  const palabras = JSON.stringify(bloques).split(/\s+/).length
  return {
    seccion,
    titulo: texto(d.titulo, "el título", 140),
    resumen: texto(d.resumen, "el resumen", 320),
    fecha: fecha(d.fecha),
    minutos: Math.max(1, Math.ceil(palabras / 200)),
    imagen: {
      src: archivo(img.src, "la foto"),
      alt: texto(img.alt, "la descripción de la foto", 200),
      credito: texto(img.credito, "el crédito de la foto", 200),
      pagina: opcional(img.pagina, "la página de la foto", 1000) && enlace(img.pagina, "la página de la foto"),
      licencia: lic.nombre && lic.url ? { nombre: texto(lic.nombre, "la licencia", 80), url: enlace(lic.url, "el enlace de la licencia") } : undefined,
    },
    bloques,
    fuentes: lista(d.fuentes).map((x) => ({
      nombre: texto(objeto(x).nombre, "el nombre de una fuente", 300),
      url: enlace(objeto(x).url, "el enlace de la fuente"),
    })),
    aviso: opcional(d.aviso, "el aviso", 400),
  }
}

export function validarContenido(tipo: TipoContenido, cuerpo: unknown) {
  const c = objeto(cuerpo)
  const estado: Estado = c.estado === "publicado" ? "publicado" : "borrador"
  try {
    const d = objeto(c.datos)
    return { estado, datos: tipo === "videos" ? video(d) : articulo(d) }
  } catch (e) {
    if (e instanceof Falta) return { error: e.message }
    throw e
  }
}

export const aSlug = (t: string) =>
  t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").slice(0, 70).replace(/^-+|-+$/g, "") || "sin-titulo"
