import { VideoPlayer } from "@/components/video-player"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { AVISO_ISIS, duracion, type HubVideo } from "@/lib/videos"

/** Video de Isis dentro de la ficha de la propiedad. Solo se muestra si la propiedad tiene uno. */
export function PropertyVideo({ video, whatsappUrl }: { video: HubVideo; whatsappUrl: string }) {
  return (
    <section id="video" className="scroll-mt-20 bg-slate-950 py-16 text-white sm:py-24">
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 sm:px-6 md:grid-cols-[minmax(0,340px)_1fr] md:gap-16">
        <VideoPlayer video={video} className="mx-auto w-full max-w-[340px] ring-1 ring-white/15" />
        <div>
          <h2 className="text-balance text-3xl font-extrabold leading-tight sm:text-5xl">{video.frase}</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-300">
            {video.sinIsis ? "Conoce" : "Isis te presenta"} {video.titulo}, en {video.lugar}, en{" "}
            {video.segundos < 60 ? `${video.segundos} segundos` : `${duracion(video.segundos)} minutos`}.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-emerald-500 px-7 py-3.5 text-base font-bold text-emerald-950 transition-colors hover:bg-emerald-400"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Agendar visita
          </a>
          {!video.sinIsis && <p className="mt-8 max-w-md text-sm leading-relaxed text-slate-400">{AVISO_ISIS}</p>}
        </div>
      </div>
    </section>
  )
}
