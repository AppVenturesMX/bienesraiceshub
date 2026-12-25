import { Handshake, ShieldCheck, UserCheck } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { brandFont } from "@/lib/fonts"

const razones = [
  {
    icon: UserCheck,
    title: "Todo conectado, de principio a fin",
    description:
      "Precalificación de crédito, cita y cierre avanzan coordinados, sin que tengas que ir armando cada paso por tu cuenta.",
  },
  {
    icon: ShieldCheck,
    title: "Precalificación de crédito sin costo",
    description:
      "Antes de agendar tu visita, confirma cuánto te prestan — sin compromiso, vía preaprueba.com.",
  },
  {
    icon: Handshake,
    title: "Acompañamiento hasta el cierre",
    description:
      "No te dejamos solo después de la visita: te apoyamos en el proceso de crédito y cierre.",
  },
]

export function HubWhyUs() {
  return (
    <section id="nosotros" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Reveal>
          <h2 className={`${brandFont.className} text-balance text-4xl leading-[1.02] tracking-tight sm:text-6xl text-slate-900`}>
            ¿Por qué buscar tu propiedad aquí?
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-600">
            Cada propiedad de este directorio pasa por el mismo proceso de precalificación y
            acompañamiento. No es un portal abierto a cualquiera.
          </p>
        </Reveal>

        <ul className="divide-y divide-emerald-100 border-y border-emerald-100">
          {razones.map((razon) => (
            <li key={razon.title} className="flex gap-5 py-7 sm:gap-7 sm:py-9">
              <razon.icon className="mt-1 h-8 w-8 shrink-0 text-emerald-600" />
              <div>
                <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">{razon.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{razon.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
