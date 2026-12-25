"use client"

import { useEffect, useState } from "react"
import {
  archivoClass, botonClass, botonPrincipalClass, Campo, campoClass, hoy, ListaContenido, prepararFoto, subir, useContenido,
} from "@/components/admin-contenido"
import type { Estado } from "@/lib/contenido-db"
import { fechaLarga, SECCIONES, type Articulo } from "@/lib/revista"
import { aBloque, aParte, type Parte } from "@/lib/revista-bloques"

type Editando = { id: string | null; estado: Estado; datos: Articulo }

const nuevo = (): Editando => ({
  id: null,
  estado: "borrador",
  datos: {
    slug: "", seccion: "Mercado", titulo: "", resumen: "", fecha: hoy(), minutos: 1,
    imagen: { src: "", alt: "", credito: "Foto: Bienes Raíces Hub" },
    bloques: [{ tipo: "texto", parrafos: [] }],
    fuentes: [],
  },
})

const vista = (id: string) => `/admin/revista/${encodeURIComponent(id)}/vista`

export default function AdminRevistaPage() {
  const { items, error, guardar, borrar } = useContenido<Articulo>("articulos")
  const [editando, setEditando] = useState<Editando | null>(null)

  if (editando)
    return <Formulario key={editando.id} inicial={editando} guardar={guardar} cerrar={() => setEditando(null)} />

  return (
    <main className="mx-auto max-w-5xl px-6 pb-32 pt-10">
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Revista</h1>
          <p className="mt-1 text-sm text-neutral-600">El artículo con la fecha más reciente es la portada.</p>
        </div>
        <button type="button" className={botonPrincipalClass} onClick={() => setEditando(nuevo())}>
          Escribir artículo
        </button>
      </div>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      {!items && !error && <p className="text-sm text-neutral-600">Cargando…</p>}
      {items?.length === 0 && <p className="text-neutral-600">Todavía no hay artículos. Escribe el primero.</p>}
      {items && items.length > 0 && (
        <ListaContenido
          items={items}
          fila={(a) => ({ foto: a.imagen.src, titulo: a.titulo, detalle: `${a.seccion}, ${fechaLarga(a.fecha)}` })}
          onEditar={setEditando}
          guardar={guardar}
          borrar={borrar}
          extra={(c) => (
            <a href={vista(c.id)} target="_blank" className={botonClass}>
              Ver
            </a>
          )}
        />
      )}
    </main>
  )
}

const AYUDA: Record<Parte["tipo"], { nombre: string; contenido: string; ayuda: string }> = {
  texto: { nombre: "Texto", contenido: "Párrafos", ayuda: "Cada vez que presionas Enter empieza un párrafo nuevo." },
  lista: { nombre: "Lista", contenido: "Puntos", ayuda: "Escribe un punto por línea." },
  barras: { nombre: "Gráfica de porcentajes", contenido: "Datos", ayuda: "Uno por línea, así: Tijuana: 8.9. Para resaltar uno, empieza la línea con *" },
}

function Formulario({
  inicial,
  guardar,
  cerrar,
}: {
  inicial: Editando
  guardar: (id: string | null, estado: Estado, datos: unknown) => Promise<string>
  cerrar: () => void
}) {
  const [id, setId] = useState(inicial.id)
  const [d, setD] = useState(inicial.datos)
  const [partes, setPartes] = useState<Parte[]>(() => inicial.datos.bloques.map(aParte))
  const [foto, setFoto] = useState<Blob | null>(null)
  const [vistaFoto, setVistaFoto] = useState(inicial.datos.imagen.src)
  const [error, setError] = useState("")
  const [paso, setPaso] = useState("")
  const [guardado, setGuardado] = useState(false)
  const publicado = inicial.estado === "publicado"
  const cambia = (c: Partial<Articulo>) => {
    setGuardado(false)
    setD((x) => ({ ...x, ...c }))
  }
  const cambiaPartes = (f: (p: Parte[]) => Parte[]) => {
    setGuardado(false)
    setPartes(f)
  }
  const cambiaParte = (i: number, c: Partial<Parte>) => cambiaPartes((p) => p.map((x, n) => (n === i ? { ...x, ...c } : x)))
  const cambiaFuente = (i: number, c: Partial<Articulo["fuentes"][number]>) =>
    cambia({ fuentes: d.fuentes.map((f, n) => (n === i ? { ...f, ...c } : f)) })

  useEffect(() => {
    if (!foto) return
    const u = URL.createObjectURL(foto)
    setVistaFoto(u)
    return () => URL.revokeObjectURL(u)
  }, [foto])

  const elegirFoto = async (f?: File) => {
    if (!f) return
    setError("")
    try {
      setFoto(await prepararFoto(f))
      // Foto nueva: la descripción, el crédito y la licencia de la anterior ya no aplican.
      cambia({ imagen: { src: "", alt: "", credito: "Foto: Bienes Raíces Hub" } })
    } catch (e) {
      setError((e as Error).message)
    }
  }

  const enviar = async (estado: Estado) => {
    setError("")
    if (!foto && !d.imagen.src) return setError("Falta elegir la foto.")
    try {
      let imagen = d.imagen
      if (!imagen.src) {
        setPaso("Subiendo la foto…")
        imagen = { ...imagen, src: await subir("fotos", foto!) }
        cambia({ imagen })
      }
      setPaso("Guardando…")
      const idNuevo = await guardar(id, estado, { ...d, imagen, bloques: partes.map(aBloque) })
      if (estado === "publicado") return cerrar()
      setId(idNuevo)
      setGuardado(true)
    } catch (e) {
      setError((e as Error).message)
    }
    setPaso("")
  }

  return (
    <main className="mx-auto max-w-3xl px-6 pb-32 pt-10">
      <h1 className="mb-8 text-2xl font-semibold">{inicial.id ? "Editar artículo" : "Escribir artículo"}</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          void enviar(((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value as Estado)
        }}
        className="space-y-5"
      >
        <Campo etiqueta="Título">
          <input required maxLength={140} value={d.titulo} onChange={(e) => cambia({ titulo: e.target.value })} className={campoClass} />
        </Campo>
        <Campo etiqueta="Resumen" ayuda="Una o dos frases. Es lo que se lee antes de entrar al artículo.">
          <textarea required maxLength={320} rows={3} value={d.resumen} onChange={(e) => cambia({ resumen: e.target.value })} className={campoClass} />
        </Campo>
        <div className="grid gap-5 sm:grid-cols-2">
          <Campo etiqueta="Sección">
            <select value={d.seccion} onChange={(e) => cambia({ seccion: e.target.value as Articulo["seccion"] })} className={campoClass}>
              {SECCIONES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </Campo>
          <Campo etiqueta="Fecha">
            <input type="date" required value={d.fecha} onChange={(e) => cambia({ fecha: e.target.value })} className={campoClass} />
          </Campo>
        </div>

        <fieldset className="space-y-4 border-t border-neutral-200 pt-6">
          <legend className="float-left mb-4 w-full text-lg font-semibold">Foto</legend>
          {vistaFoto && <img src={vistaFoto} alt="" className="clear-both aspect-video w-full rounded object-cover" />}
          <Campo etiqueta={vistaFoto ? "Cambiar foto" : "Elegir foto"} ayuda="Horizontal. Usa solo fotos tuyas o con permiso.">
            <input type="file" accept="image/jpeg,image/png,image/webp" disabled={!!paso} onChange={(e) => void elegirFoto(e.target.files?.[0])} className={archivoClass} />
          </Campo>
          <Campo etiqueta="Qué se ve en la foto" ayuda="Sirve a personas con lector de pantalla y a Google.">
            <input required maxLength={200} value={d.imagen.alt} onChange={(e) => cambia({ imagen: { ...d.imagen, alt: e.target.value } })} className={campoClass} />
          </Campo>
          <Campo etiqueta="Crédito">
            <input required maxLength={200} value={d.imagen.credito} onChange={(e) => cambia({ imagen: { ...d.imagen, credito: e.target.value } })} className={campoClass} />
          </Campo>
        </fieldset>

        <fieldset className="border-t border-neutral-200 pt-6">
          <legend className="float-left mb-4 w-full text-lg font-semibold">Artículo</legend>
          <div className="clear-both space-y-8">
            {partes.map((p, i) => (
              <div key={i} className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-medium text-emerald-800">{AYUDA[p.tipo].nombre}</h2>
                  <div className="flex gap-2">
                    {i > 0 && (
                      <button
                        type="button"
                        className={botonClass}
                        onClick={() => cambiaPartes((x) => x.map((y, n) => (n === i - 1 ? x[i] : n === i ? x[i - 1] : y)))}
                      >
                        Subir
                      </button>
                    )}
                    {partes.length > 1 && (
                      <button
                        type="button"
                        className={`${botonClass} text-red-700`}
                        onClick={() => {
                          if (!p.contenido.trim() || window.confirm("¿Quitar esta parte del artículo?"))
                            cambiaPartes((x) => x.filter((_, n) => n !== i))
                        }}
                      >
                        Quitar
                      </button>
                    )}
                  </div>
                </div>
                <Campo etiqueta={p.tipo === "barras" ? "Título de la gráfica" : "Subtítulo (opcional)"}>
                  <input required={p.tipo === "barras"} maxLength={140} value={p.titulo} onChange={(e) => cambiaParte(i, { titulo: e.target.value })} className={campoClass} />
                </Campo>
                <Campo etiqueta={AYUDA[p.tipo].contenido} ayuda={AYUDA[p.tipo].ayuda}>
                  <textarea required rows={p.tipo === "texto" ? 9 : 6} value={p.contenido} onChange={(e) => cambiaParte(i, { contenido: e.target.value })} className={campoClass} />
                </Campo>
                {p.tipo === "barras" && (
                  <Campo etiqueta="Nota al pie" ayuda="Di qué se compara y de dónde salen los datos.">
                    <input required maxLength={400} value={p.nota} onChange={(e) => cambiaParte(i, { nota: e.target.value })} className={campoClass} />
                  </Campo>
                )}
              </div>
            ))}
            <div className="flex flex-wrap gap-2">
              {(Object.keys(AYUDA) as Parte["tipo"][]).map((tipo) => (
                <button key={tipo} type="button" className={botonClass} onClick={() => cambiaPartes((x) => [...x, { tipo, titulo: "", contenido: "", nota: "" }])}>
                  Agregar {AYUDA[tipo].nombre.toLowerCase()}
                </button>
              ))}
            </div>
          </div>
        </fieldset>

        <fieldset className="border-t border-neutral-200 pt-6">
          <legend className="float-left mb-1 w-full text-lg font-semibold">Fuentes</legend>
          <div className="clear-both space-y-4">
            <p className="text-sm text-neutral-600">Si das una cifra o citas una ley, agrega de dónde salió.</p>
            {d.fuentes.map((f, i) => (
              <div key={i} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
                <Campo etiqueta="Nombre">
                  <input required maxLength={300} value={f.nombre} onChange={(e) => cambiaFuente(i, { nombre: e.target.value })} className={campoClass} />
                </Campo>
                <Campo etiqueta="Enlace">
                  <input required type="url" placeholder="https://" value={f.url} onChange={(e) => cambiaFuente(i, { url: e.target.value })} className={campoClass} />
                </Campo>
                <button type="button" className={`${botonClass} text-red-700`} onClick={() => cambia({ fuentes: d.fuentes.filter((_, n) => n !== i) })}>
                  Quitar
                </button>
              </div>
            ))}
            <button type="button" className={botonClass} onClick={() => cambia({ fuentes: [...d.fuentes, { nombre: "", url: "" }] })}>
              Agregar fuente
            </button>
          </div>
        </fieldset>
        <Campo etiqueta="Aviso (opcional)" ayuda="Ejemplo: Este artículo es informativo. No es una recomendación de inversión.">
          <input maxLength={400} value={d.aviso ?? ""} onChange={(e) => cambia({ aviso: e.target.value })} className={campoClass} />
        </Campo>

        <div className="space-y-4 border-t border-neutral-200 pt-6">
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <p aria-live="polite" className="text-sm text-neutral-700">
            {paso}
            {!paso && guardado && id && (
              <>
                Borrador guardado.{" "}
                <a href={vista(id)} target="_blank" className="font-medium text-emerald-800 underline underline-offset-2">
                  Ver cómo queda
                </a>
              </>
            )}
          </p>
          <div className="flex flex-wrap gap-3">
            <button type="submit" value="publicado" disabled={!!paso} className={botonPrincipalClass}>
              {publicado ? "Guardar cambios" : "Publicar"}
            </button>
            {!publicado && (
              <button type="submit" value="borrador" disabled={!!paso} className={botonClass}>
                Guardar borrador
              </button>
            )}
            <button
              type="button"
              disabled={!!paso}
              className={botonClass}
              onClick={() => {
                if (guardado || window.confirm("¿Salir? Se pierde lo que no hayas guardado.")) cerrar()
              }}
            >
              Salir
            </button>
          </div>
        </div>
      </form>
    </main>
  )
}
