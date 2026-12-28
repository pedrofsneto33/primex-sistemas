import { ImageResponse } from "next/og"

export const alt = "PrimeX Sentinela — risco Pix explicado, decisão humana. PrimeX Sistemas, atendimento em toda a América do Sul, com CNPJ"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#FFFFFF",
          color: "#111111",
        }}
      >
        <div style={{ fontSize: 28, color: "#007A33", letterSpacing: 4, marginBottom: 24 }}>
          AMÉRICA DO SUL
        </div>
        <div style={{ fontSize: 120, fontWeight: 700, display: "flex" }}>
          PRIMEX&nbsp;<span style={{ color: "#007A33" }}>SISTEMAS</span>
        </div>
        <div style={{ fontSize: 34, color: "#3D3D3D", marginTop: 28 }}>
          Tecnologia para empresas que querem crescer.
        </div>
        <div style={{ fontSize: 30, color: "#007A33", fontWeight: 700, marginTop: 20 }}>
          PrimeX Sentinela — risco Pix explicado, decisão humana.
        </div>
      </div>
    ),
    size
  )
}
