import { del } from "@vercel/blob"
import { NextResponse, type NextRequest } from "next/server"
import { isAdminAuthenticated } from "@/lib/admin-auth"
import { borrarContenido, esTipo, guardarContenido, listarContenido, type TipoContenido } from "@/lib/contenido-db"
import { esArchivoSubido, validarContenido } from "@/lib/contenido-validar"

type Ruta = { params: Promise<{ tipo: string; id: string }> }
const falla = (error: string, status: number) => NextResponse.json({ error }, { status })

const archivosDe = (d: { src?: string; poster?: string; imagen?: { src?: string } }) =>
  [d.src, d.poster, d.imagen?.src].filter(esArchivoSubido)

/** Libera espacio. Si falla, el contenido ya quedó guardado: solo se anota. */
async function borrarArchivos(urls: string[]) {
  if (!urls.length) return
  try {
    await del(urls, { token: process.env.bienesraiceshubpublic_READ_WRITE_TOKEN })
  } catch (error) {
    console.error("No se pudieron borrar archivos sin uso:", urls, error)
  }
}

const buscar = async (tipo: TipoContenido, id: string) => (await listarContenido(tipo)).find((c) => c.id === id)

export async function PUT(request: NextRequest, { params }: Ruta) {
  if (!(await isAdminAuthenticated())) return falla("Tu sesión terminó. Vuelve a entrar al panel.", 401)
  const { tipo, id } = await params
  if (!esTipo(tipo)) return falla("No existe ese apartado.", 404)
  const v = validarContenido(tipo, await request.json().catch(() => null))
  if ("error" in v) return falla(v.error!, 400)
  try {
    const antes = await buscar(tipo, id)
    if (!antes) return falla("Ya no existe. Pudo borrarse desde otra ventana.", 404)
    await guardarContenido(tipo, id, v.estado, tipo === "videos" ? { id, ...v.datos } : { slug: id, ...v.datos })
    const enUso = archivosDe(v.datos)
    await borrarArchivos(archivosDe(antes.datos).filter((u) => !enUso.includes(u)))
    return NextResponse.json({ ok: true, id })
  } catch (error) {
    console.error(`Error guardando ${tipo}/${id}:`, error)
    return falla("No se pudo guardar. Intenta de nuevo.", 500)
  }
}

export async function DELETE(_request: NextRequest, { params }: Ruta) {
  if (!(await isAdminAuthenticated())) return falla("Tu sesión terminó. Vuelve a entrar al panel.", 401)
  const { tipo, id } = await params
  if (!esTipo(tipo)) return falla("No existe ese apartado.", 404)
  try {
    const antes = await buscar(tipo, id)
    if (!antes) return falla("Ya no existe. Pudo borrarse desde otra ventana.", 404)
    await borrarContenido(tipo, id)
    await borrarArchivos(archivosDe(antes.datos))
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error(`Error borrando ${tipo}/${id}:`, error)
    return falla("No se pudo borrar. Intenta de nuevo.", 500)
  }
}
