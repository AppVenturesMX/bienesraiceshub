import type { Bloque } from "@/lib/revista"

// En el panel cada parte del artículo se escribe como texto simple: una línea
// por párrafo, por punto o por barra. Aquí se convierte de ida y vuelta.
export type Parte = { tipo: Bloque["tipo"]; titulo: string; contenido: string; nota: string }

export const aParte = (b: Bloque): Parte => ({
  tipo: b.tipo,
  titulo: b.titulo ?? "",
  nota: b.tipo === "barras" ? b.nota : "",
  contenido:
    b.tipo === "texto"
      ? b.parrafos.join("\n\n")
      : b.tipo === "lista"
        ? b.puntos.join("\n")
        : b.datos.map((d) => `${d.destacado ? "* " : ""}${d.nombre}: ${d.valor}`).join("\n"),
})

export const aBloque = ({ tipo, titulo, contenido, nota }: Parte): Bloque => {
  const lineas = contenido.split("\n").map((l) => l.trim()).filter(Boolean)
  if (tipo === "texto") return { tipo, titulo, parrafos: lineas }
  if (tipo === "lista") return { tipo, titulo, puntos: lineas.map((l) => l.replace(/^[-•]\s+/, "")) }
  return {
    tipo,
    titulo,
    nota,
    datos: lineas.map((l) => {
      const m = l.match(/^(\*?)\s*(.+?)\s*:\s*([\d.]+)\s*%?$/)
      // Sin número válido, el servidor explica cómo se escribe.
      return m ? { nombre: m[2], valor: Number(m[3]), destacado: m[1] === "*" || undefined } : { nombre: l, valor: Number.NaN }
    }),
  }
}
