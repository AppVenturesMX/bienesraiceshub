// Videos de Isis publicados en Facebook e Instagram, servidos desde el propio
// sitio (public/media) para que carguen rápido y sin rastreadores externos.
// Los nuevos se agregan desde el panel (/admin/videos); ver lib/contenido-db.ts.
export type HubVideo = {
  id: string
  /** Propiedad del catálogo. El precio y el estado siempre salen de la base de datos, nunca de aquí. */
  slug?: string
  titulo: string
  lugar: string
  frase: string
  segundos: number
  /** Archivos subidos desde el panel. Sin ellos se usan /media/<id>.mp4 y .jpg. */
  src?: string
  poster?: string
  /** Verdadero si Isis no aparece en el video. */
  sinIsis?: boolean
  /** Fecha de publicación (AAAA-MM-DD), para los datos estructurados de Google. */
  fecha?: string
}

export const videos: HubVideo[] = [
  {
    id: "recorrido-casa-granizo",
    slug: "granizo-playas-tijuana",
    titulo: "Recorrido por Casa Granizo",
    lugar: "Playas de Tijuana",
    frase: "Pasa, te abro la puerta de Casa Granizo.",
    segundos: 22,
    fecha: "2026-12-25",
  },
  {
    id: "terreno-malecon",
    slug: "terreno-209m2-playas-de-tijuana",
    titulo: "Terreno Malecón",
    lugar: "Playas de Tijuana",
    frase: "¿Qué construirías frente al mar?",
    segundos: 34,
    fecha: "2026-12-21",
  },
  {
    id: "casa-granizo",
    slug: "granizo-playas-tijuana",
    titulo: "Casa Granizo",
    lugar: "Playas de Tijuana",
    frase: "Imagina empezar el día caminando al mar.",
    segundos: 31,
    fecha: "2026-12-20",
  },
  {
    id: "casa-arrecife",
    slug: "arrecife-san-antonio-del-mar",
    titulo: "Casa Arrecife",
    lugar: "San Antonio del Mar",
    frase: "¿Y si cada atardecer lo vieras desde tu sala?",
    segundos: 31,
    fecha: "2026-12-20",
  },
]

export const videoHub: HubVideo = {
  id: "asi-funciona",
  titulo: "Así funciona Bienes Raíces Hub",
  lugar: "Baja California",
  frase: "De ver una propiedad a tener las llaves.",
  segundos: 35,
}

export const videoSrc = (v: HubVideo) => v.src ?? `/media/${v.id}.mp4`
export const videoPoster = (v: HubVideo) => v.poster ?? `/media/${v.id}.jpg`
export const duracion = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`

export const AVISO_ISIS =
  "Isis es una asesora virtual creada con inteligencia artificial. Las propiedades, los datos y sus fotos son reales."

/** Peso máximo de un video subido desde el panel. */
export const MAX_VIDEO_MB = 20
