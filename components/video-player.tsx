"use client"

import { useRef, useState } from "react"
import { Play } from "lucide-react"
import { videoPoster, videoSrc, type HubVideo } from "@/lib/videos"

/** Video vertical 9:16. No descarga nada hasta que la persona toca reproducir, y al iniciar pausa cualquier otro. */
export function VideoPlayer({ video, className = "" }: { video: HubVideo; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [iniciado, setIniciado] = useState(false)

  const reproducir = () => {
    setIniciado(true)
    ref.current?.play().catch(() => {})
  }

  return (
    <div className={`relative aspect-[9/16] overflow-hidden rounded-3xl bg-slate-950 ${className}`}>
      <video
        ref={ref}
        src={videoSrc(video)}
        poster={videoPoster(video)}
        preload="none"
        playsInline
        controls={iniciado}
        aria-label={`Video: ${video.titulo}`}
        onPlay={(e) => {
          document.querySelectorAll("video").forEach((v) => v !== e.currentTarget && v.pause())
        }}
        onEnded={(e) => {
          e.currentTarget.load()
          setIniciado(false)
        }}
        className="h-full w-full object-cover"
      />
      {!iniciado && (
        <button
          type="button"
          onClick={reproducir}
          aria-label={`Reproducir ${video.titulo}, ${video.segundos} segundos`}
          className="group absolute inset-0 flex items-center justify-center focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-emerald-400"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-emerald-700 shadow-xl transition-transform group-hover:scale-110 motion-reduce:transition-none">
            <Play className="ml-1 h-7 w-7 fill-current" />
          </span>
          <span className="absolute right-4 top-4 rounded-full bg-slate-950/75 px-2.5 py-1 text-xs font-semibold tabular-nums text-white">
            0:{String(video.segundos).padStart(2, "0")}
          </span>
        </button>
      )}
    </div>
  )
}
