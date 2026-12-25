import { Reveal } from "@/components/reveal"
import { brandFont } from "@/lib/fonts"

const pasos = [
  {
    numero: "1",
    title: "Explora el directorio",
    description: "Revisa las propiedades disponibles y elige la que te interesa.",
  },
  {
    numero: "2",
    title: "Precalifícate sin costo",
    description: "Antes de agendar, confirma cuánto te prestan vía preaprueba.com — sin compromiso.",
  },
  {
    numero: "3",
    title: "Agenda tu visita",
    description: "Coordina una cita directo con tu asesor por WhatsApp.",
  },
  {
    numero: "4",
    title: "Cierra con acompañamiento",
    description: "Te apoyamos en el trámite de crédito y cierre hasta que tengas las llaves.",
  },
]

export function HubHowItWorks() {
  return (
    <section id="como-funciona" className="scroll-mt-20 bg-emerald-950 py-20 text-white sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <h2 className={`${brandFont.className} text-balance text-4xl leading-[1.02] tracking-tight sm:text-6xl`}>Cómo funciona</h2>
          <p className="mt-5 max-w-xl text-lg text-emerald-100">
            De ver una propiedad a tener las llaves, en cuatro pasos.
          </p>
        </Reveal>

        <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {pasos.map((paso) => (
            <li key={paso.numero} className="border-t-2 border-emerald-400 pt-5">
              <span className={`${brandFont.className} block text-7xl leading-none tracking-tighter text-emerald-400`}>
                {paso.numero}
              </span>
              <h3 className="mt-6 text-xl font-bold">{paso.title}</h3>
              <p className="mt-2 leading-relaxed text-emerald-100">{paso.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
