// Constantes de marca y negocio compartidas por todo el sitio.
// Bienes Raíces Hub es una marca de corretaje propia (no un directorio abierto):
// cada propiedad listada aquí pasa por el mismo proceso conectado —
// precalificación, cita y cierre — hacia preaprueba.com en cada una.

export const SITE_NAME = "Bienes Raíces Hub"
/** Dirección completa de un archivo, venga del sitio o de Vercel Blob. */
export const urlCompleta = (u: string) => (u.startsWith("http") ? u : `${SITE_URL}${u}`)
/** JSON-LD seguro dentro de <script>: el texto del panel no puede cerrar la etiqueta. */
export const jsonLdSeguro = (o: unknown) => JSON.stringify(o).replace(/</g, "\\u003c")

export const SITE_TAGLINE =
  "Encuentra tu casa, precalifícate sin costo y llega a la firma con un mismo equipo."
export const SITE_DESCRIPTION =
  "Directorio de propiedades en venta en Baja California, cada una con precalificación de crédito sin costo vía preaprueba.com."

// URL canónica del Hub (dominio propio, versión www — ver
// claude/bienes-raices-hub-proceso-alta-propiedades.md sección 0: la
// raíz bienesraiceshub.com redirige 308 a esta). Usada por metadataBase,
// el sitemap, robots.txt y los datos estructurados (JSON-LD) — ver
// claude/estrategia-seo-google-oct-2026.md.
export const SITE_URL = "https://www.bienesraiceshub.com"

export const PREAPRUEBA_URL = "https://preaprueba.com"

// Número de WhatsApp de contacto general del asesor (usado como fallback
// cuando una sección no está atada a una propiedad específica).
export const WHATSAPP_NUMBER = "5216641200764"

export function buildWhatsAppUrl(message: string, number: string = WHATSAPP_NUMBER) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export const GENERAL_WHATSAPP_URL = buildWhatsAppUrl(
  "Hola, vi Bienes Raíces Hub y quiero más información.",
)

// CTAs del selector de intención (comprar / vender / rentar) en el hero del Hub.
export const SELL_WHATSAPP_URL = buildWhatsAppUrl(
  "Hola, quiero vender mi propiedad. ¿Me pueden ayudar?",
)
export const RENT_WHATSAPP_URL = buildWhatsAppUrl(
  "Hola, busco rentar una propiedad en Baja California. ¿Qué tienen disponible?",
)
