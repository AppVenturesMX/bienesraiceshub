import { handleUpload, type HandleUploadBody } from "@vercel/blob/client"
import { NextResponse, type NextRequest } from "next/server"
import { isAdminAuthenticated } from "@/lib/admin-auth"
import { MAX_VIDEO_MB } from "@/lib/videos"

// Autoriza subir videos y fotos de los apartados Videos y Revista. El archivo va
// directo del navegador a Vercel Blob, igual que en upload-photo.
export async function POST(request: NextRequest): Promise<NextResponse> {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Tu sesión terminó. Vuelve a entrar al panel." }, { status: 401 })
  }
  try {
    const respuesta = await handleUpload({
      body: (await request.json()) as HandleUploadBody,
      request,
      token: process.env.bienesraiceshubpublic_READ_WRITE_TOKEN,
      onBeforeGenerateToken: async (pathname) => {
        const esVideo = pathname.startsWith("contenido/videos/")
        if (!esVideo && !pathname.startsWith("contenido/fotos/")) throw new Error("Carpeta no permitida.")
        return {
          allowedContentTypes: esVideo ? ["video/mp4"] : ["image/jpeg"],
          addRandomSuffix: true,
          // Plan Hobby: 1 GB guardado y 10 GB de descargas al mes para TODO el almacén, fotos de
          // propiedades incluidas. Si se rebasa, Vercel lo bloquea 30 días; por eso el tope es bajo.
          maximumSizeInBytes: (esVideo ? MAX_VIDEO_MB : 10) * 1024 * 1024,
        }
      },
    })
    return NextResponse.json(respuesta)
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 400 })
  }
}
