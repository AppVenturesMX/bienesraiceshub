// Videos de Isis publicados en Facebook e Instagram, servidos desde el propio
// sitio (public/media) para que carguen rápido y sin rastreadores externos.
// Para agregar uno: subir <id>.mp4 y <id>.jpg a public/media y añadirlo aquí.
export type HubVideo = {
  id: string
  /** Propiedad del catálogo. El precio y el estado siempre salen de la base de datos, nunca de aquí. */
  slug?: string
  titulo: string
  lugar: string
  frase: string
  segundos: number
  /** Fecha de publicación (AAAA-MM-DD), para los datos estructurados de Google. */
  fecha?: string
}

export const videos: HubVideo[] = [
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

export const videoSrc = (v: HubVideo) => `/media/${v.id}.mp4`
export const videoPoster = (v: HubVideo) => `/media/${v.id}.jpg`
export const videoDePropiedad = (slug: string) => videos.find((v) => v.slug === slug)

export const AVISO_ISIS =
  "Isis es una asesora virtual creada con inteligencia artificial. Las propiedades, los datos y sus fotos son reales."
