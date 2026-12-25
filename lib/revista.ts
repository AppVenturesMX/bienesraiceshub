// Primeros artículos de la revista. Los nuevos se agregan desde el panel
// (/admin/revista); ver lib/contenido-db.ts. El más reciente es la portada.
// Regla de la casa: ninguna cifra sin su fuente oficial en `fuentes`.
export type Bloque =
  | { tipo: "texto"; titulo?: string; parrafos: string[] }
  | { tipo: "lista"; titulo?: string; puntos: string[] }
  | { tipo: "barras"; titulo: string; nota: string; datos: { nombre: string; valor: number; destacado?: boolean }[] }

export const SECCIONES = ["Mercado", "Guías", "Vivir en la costa"] as const

export type Articulo = {
  slug: string
  seccion: (typeof SECCIONES)[number]
  titulo: string
  resumen: string
  fecha: string // AAAA-MM-DD
  minutos: number
  imagen: { src: string; alt: string; credito: string; licencia?: { nombre: string; url: string }; pagina?: string }
  bloques: Bloque[]
  fuentes: { nombre: string; url: string }[]
  aviso?: string
}

export const articulos: Articulo[] = [
  {
    slug: "precio-vivienda-tijuana-2026",
    seccion: "Mercado",
    titulo: "En Tijuana, la vivienda sube más que el promedio del país",
    resumen:
      "El valor de las casas compradas con crédito creció 8.9% entre enero y septiembre de 2026. Qué mide ese número y cómo usarlo si piensas comprar o vender.",
    fecha: "2026-12-24",
    minutos: 2,
    imagen: {
      src: "/media/revista/fachada-playas.jpg",
      alt: "Fachada blanca de una casa de dos pisos en Playas de Tijuana",
      credito: "Foto: Bienes Raíces Hub",
    },
    bloques: [
      {
        tipo: "texto",
        parrafos: [
          "La Sociedad Hipotecaria Federal (SHF) publica cada trimestre un índice con los avalúos de las viviendas que se compran con crédito hipotecario. En su boletín del 10 de noviembre de 2026, la zona metropolitana de Tijuana aparece con un aumento de 8.9% de enero a septiembre, comparado con los mismos meses de 2025. El promedio nacional fue de 7.6%.",
          "De las ocho zonas metropolitanas que reporta el boletín, solo Guadalajara subió más.",
        ],
      },
      {
        tipo: "barras",
        titulo: "Aumento del valor de la vivienda, enero a septiembre de 2026",
        nota: "Comparado con el mismo periodo de 2025. Fuente: Índice SHF, tercer trimestre de 2026.",
        datos: [
          { nombre: "Guadalajara", valor: 10.1 },
          { nombre: "Tijuana", valor: 8.9, destacado: true },
          { nombre: "Puebla y Tlaxcala", valor: 8.2 },
          { nombre: "León", valor: 8.1 },
          { nombre: "Monterrey", valor: 7.8 },
          { nombre: "Promedio nacional", valor: 7.6 },
          { nombre: "Toluca", valor: 5.4 },
          { nombre: "Querétaro", valor: 5.2 },
          { nombre: "Valle de México", valor: 4.6 },
        ],
      },
      {
        tipo: "texto",
        titulo: "Lo que el índice no te dice",
        parrafos: [
          "El número junta muchas casas distintas en toda la zona metropolitana. No dice cuánto vale una propiedad en particular, ni separa Playas de Tijuana del resto de la ciudad. Tampoco incluye las compras de contado, y no asegura que los precios seguirán igual.",
          "Para una casa concreta, lo que cuenta es su avalúo y el precio de propiedades parecidas en la misma colonia.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Cómo usarlo",
        puntos: [
          "Si vas a comprar, pide el avalúo y compáralo con el precio que te ofrecen antes de firmar.",
          "Si vas a vender, revisa tu precio con datos recientes. El de hace un año puede haberse quedado atrás.",
          "Si usarás crédito, compara la tasa y el costo total entre bancos. El mismo boletín reporta una tasa hipotecaria promedio de 11.31% en el segundo trimestre de 2026.",
        ],
      },
    ],
    fuentes: [
      {
        nombre: "Sociedad Hipotecaria Federal, Índice SHF de Precios de la Vivienda, tercer trimestre de 2026",
        url: "https://www.gob.mx/shf/prensa/indice-shf-de-precios-de-la-vivienda-en-mexico-tercer-trimestre-de-2026",
      },
    ],
    aviso: "Este artículo es informativo. No es un avalúo ni una recomendación de inversión.",
  },
  {
    slug: "comprar-casa-playa-extranjero-fideicomiso",
    seccion: "Guías",
    titulo: "¿Eres extranjero? Así puedes comprar una casa cerca del mar",
    resumen:
      "En la costa y la frontera se compra por medio de un fideicomiso con un banco. Te explicamos qué es, cuánto dura y qué derechos te da.",
    fecha: "2026-12-24",
    minutos: 3,
    imagen: {
      src: "/media/revista/atardecer-playas.jpg",
      alt: "Personas en la orilla del mar durante un atardecer naranja en Playas de Tijuana",
      credito: "Foto: Cbojorquez75, Wikimedia Commons (recortada)",
      licencia: { nombre: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/deed.es" },
      pagina: "https://commons.wikimedia.org/wiki/File:Sunset_Playas_de_Tijuana.jpg",
    },
    bloques: [
      {
        tipo: "texto",
        parrafos: [
          "La ley mexicana llama zona restringida a una franja de 100 kilómetros a lo largo de las fronteras y de 50 kilómetros a lo largo de las playas. Tijuana, Rosarito y Ensenada tienen costa, y Tijuana además está en la frontera.",
          "Dentro de esa franja, una persona extranjera no compra una casa directamente a su nombre. Lo hace con un fideicomiso: un banco mexicano adquiere los derechos sobre la propiedad, y tú quedas como fideicomisario, es decir, la persona que la usa y la aprovecha.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Lo que dice la ley",
        puntos: [
          "El banco necesita un permiso de la Secretaría de Relaciones Exteriores para cada fideicomiso.",
          "El fideicomiso dura hasta 50 años y se puede prorrogar si lo solicitas.",
          "Te da el uso y goce de la propiedad, incluidos los rendimientos que produzca, como una renta.",
          "La Secretaría debe resolver el permiso en cinco días hábiles si se presenta en su oficina central, o en treinta si se presenta en una delegación estatal.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué preguntar antes de firmar",
        puntos: [
          "Al banco: cuánto cobra por abrir el fideicomiso y cuánto cada año por administrarlo.",
          "Al notario: el total de impuestos, derechos y honorarios, por escrito.",
          "Al vendedor: el certificado de libertad de gravamen y el predial al corriente.",
          "A quien te asesore: qué pasa con la propiedad si faltas tú, y cómo nombrar a un beneficiario.",
        ],
      },
      {
        tipo: "texto",
        titulo: "¿Y si la propiedad ya está en un fideicomiso?",
        parrafos: [
          "Pregunta cuántos años le quedan y qué conviene más: tomar el que ya existe o abrir uno nuevo. El banco y el notario te pueden decir el costo de cada camino.",
        ],
      },
    ],
    fuentes: [
      {
        nombre: "Ley de Inversión Extranjera, artículos 2 y 11 a 14 (última reforma: 19 de noviembre de 2026)",
        url: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LIE.pdf",
      },
    ],
    aviso: "Este artículo es informativo y no sustituye la asesoría de un notario o abogado para tu caso.",
  },
  {
    slug: "wellness-living-que-revisar-en-una-visita",
    seccion: "Vivir en la costa",
    titulo: "Wellness living: siete cosas que puedes revisar en una visita",
    resumen:
      "Una casa que te hace sentir bien se nota en la luz, el aire y el silencio. Llévate esta lista a tu próxima cita.",
    fecha: "2026-12-24",
    minutos: 2,
    imagen: {
      src: "/media/revista/sala-mar.jpg",
      alt: "Sala con techo de madera, chimenea y ventanales hacia el mar en San Antonio del Mar",
      credito: "Foto: Casa Arrecife, Bienes Raíces Hub",
    },
    bloques: [
      {
        tipo: "texto",
        parrafos: [
          "Wellness living es elegir un hogar pensando en cómo vas a vivir en él, además de los metros y el precio. No hace falta un spa ni un gimnasio. Mucho de lo que importa se puede comprobar en una sola visita, si sabes qué mirar.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Tu lista para la visita",
        puntos: [
          "Luz: apaga los focos. ¿Puedes leer en la sala y en la cocina a media mañana?",
          "Aire: abre dos ventanas en lados opuestos y siente si corre.",
          "Silencio: cierra todo y quédate un minuto sin hablar en la recámara principal.",
          "Humedad: cerca del mar, revisa esquinas, clósets y la herrería. Busca manchas, pintura levantada y óxido.",
          "Afuera: imagina tu mañana en el patio o la terraza. ¿Le da el sol a la hora en que la usarías?",
          "A pie: camina diez minutos alrededor. ¿Qué encuentras: tienda, parque, mar?",
          "Un lugar para ti: ubica dónde trabajarías, leerías o harías ejercicio sin mover muebles.",
        ],
      },
      {
        tipo: "texto",
        titulo: "Ve dos veces",
        parrafos: [
          "Si una casa te gusta, regresa a otra hora. El tráfico, el viento y la luz de la tarde cuentan una historia distinta a la de la mañana.",
        ],
      },
    ],
    fuentes: [],
  },
]

export const fechaLarga = (fecha: string) =>
  new Date(`${fecha}T12:00:00Z`).toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
