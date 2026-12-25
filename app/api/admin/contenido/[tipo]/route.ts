import { NextResponse, type NextRequest } from "next/server"
import { isAdminAuthenticated } from "@/lib/admin-auth"
import { esTipo, guardarContenido, idLibre, listarContenido } from "@/lib/contenido-db"
import { aSlug, validarContenido } from "@/lib/contenido-validar"

type Ruta = { params: Promise<{ tipo: string }> }
const falla = (error: string, status: number) => NextResponse.json({ error }, { status })

export async function GET(_request: NextRequest, { params }: Ruta) {
  if (!(await isAdminAuthenticated())) return falla("Tu sesión terminó. Vuelve a entrar al panel.", 401)
  const { tipo } = await params
  if (!esTipo(tipo)) return falla("No existe ese apartado.", 404)
  try {
    return NextResponse.json({ contenido: await listarContenido(tipo) })
  } catch (error) {
    console.error(`Error leyendo ${tipo}:`, error)
    return falla("No se pudo cargar la lista. Intenta de nuevo.", 500)
  }
}

export async function POST(request: NextRequest, { params }: Ruta) {
  if (!(await isAdminAuthenticated())) return falla("Tu sesión terminó. Vuelve a entrar al panel.", 401)
  const { tipo } = await params
  if (!esTipo(tipo)) return falla("No existe ese apartado.", 404)
  const v = validarContenido(tipo, await request.json().catch(() => null))
  if ("error" in v) return falla(v.error!, 400)
  try {
    const id = await idLibre(tipo, aSlug(v.datos.titulo))
    await guardarContenido(tipo, id, v.estado, tipo === "videos" ? { id, ...v.datos } : { slug: id, ...v.datos })
    return NextResponse.json({ ok: true, id })
  } catch (error) {
    console.error(`Error guardando en ${tipo}:`, error)
    return falla("No se pudo guardar. Intenta de nuevo.", 500)
  }
}
