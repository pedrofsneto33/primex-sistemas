import type { MetadataRoute } from "next"
import { site } from "@/data/site"

// Ícones gerados no build por scripts/generate-icons.mjs a partir dos
// assets/*.png.b64 (cubo isométrico verde com P, mesmo símbolo do Logo).
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "PrimeX",
    description:
      "Tecnologia para empresas que querem crescer: sistemas que organizam, automatizam e vendem, sob medida para o seu negócio.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#FFFFFF",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  }
}
