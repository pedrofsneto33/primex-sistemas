"use client"

import { useEffect, useRef } from "react"
import { ListChecks, ShieldCheck, UserCheck } from "lucide-react"

const fazemos = [
  { label: "Score explicável, ponto a ponto", tag: "Motivo", icon: ShieldCheck },
  { label: "Decisão humana registrada", tag: "Analista", icon: UserCheck },
  { label: "Trilha de auditoria do caso", tag: "Contestável", icon: ListChecks },
  { label: "Demonstração com dados fictícios", tag: "Sem banco", icon: ShieldCheck },
]

/**
 * Hero 3D leve — custo zero, sem biblioteca.
 * Profundidade real com CSS 3D: painel atrás (translateZ negativo),
 * celular no meio inclinando com o ponteiro, chips flutuando na frente
 * (translateZ positivo). Só `transform` (GPU), sem layout/repaint.
 * Celular: sem ponteiro, só flutuação suave. Reduced-motion: parado.
 */
export default function Hero3D() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const stage = stageRef.current
    if (!wrap || !stage) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (!window.matchMedia("(pointer: fine)").matches) return

    let raf = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = wrap.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width - 0.5
        const y = (e.clientY - r.top) / r.height - 0.5
        stage.style.transform = `rotateY(${(x * 14).toFixed(2)}deg) rotateX(${(-y * 10).toFixed(2)}deg)`
      })
    }
    const onLeave = () => {
      cancelAnimationFrame(raf)
      stage.style.transform = "rotateY(-6deg) rotateX(2deg)"
    }
    wrap.addEventListener("pointermove", onMove)
    wrap.addEventListener("pointerleave", onLeave)
    return () => {
      cancelAnimationFrame(raf)
      wrap.removeEventListener("pointermove", onMove)
      wrap.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  return (
    <div
      ref={wrapRef}
      className="px-hero3d relative mx-auto w-full max-w-[320px] pb-4 pt-2 md:max-w-[480px] md:pb-10 md:pt-4"
      aria-hidden="true"
    >
      <div className="px-hero3d-stage" ref={stageRef}>
        {/* Camada de fundo: painel verde clarinho atrás do celular */}
        <div className="px-hero3d-back absolute inset-y-6 right-0 w-[84%] rounded-[32px] bg-primex-green-soft" />
        {/* Anel decorativo em profundidade intermediária */}
        <div className="px-hero3d-ring" />

        {/* Celular */}
        <div className="px-hero3d-phone relative w-[292px] max-w-full md:w-[340px] rounded-[40px] bg-primex-black p-2.5 shadow-[0_32px_64px_rgb(10_10_10/0.22)]">
          <div className="overflow-hidden rounded-[32px] bg-primex-white">
            <div className="flex items-center justify-between px-5 pb-2 pt-4">
              <span className="font-display text-sm font-extrabold tracking-tight">
                PRIMEX<span className="text-primex-green-text"> Sentinela</span>
              </span>
              <span className="h-1.5 w-10 rounded-full bg-primex-line" />
            </div>
            <p className="px-5 text-xs font-bold uppercase tracking-[0.18em] text-primex-green-text">
              Antifraude Pix explicável
            </p>
            <ul className="space-y-2 px-3 py-3 md:space-y-2.5 md:px-4 md:py-4">
              {fazemos.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-2.5 last:hidden md:last:flex rounded-2xl bg-primex-surface px-3 py-2.5 md:gap-3 md:px-4 md:py-3"
                >
                  <item.icon size={20} strokeWidth={2} className="shrink-0 text-primex-green-text" />
                  <span className="min-w-0 flex-1 text-sm font-semibold leading-snug">{item.label}</span>
                  <span className="shrink-0 rounded-full bg-primex-green px-2.5 py-1 text-[11px] font-bold text-primex-black">
                    {item.tag}
                  </span>
                </li>
              ))}
            </ul>
            <p className="px-4 pb-4 text-xs md:px-5 md:pb-5 leading-relaxed text-primex-gray-700">
              Sem caixa-preta: o analista vê o motivo de cada ponto, decide e registra.
            </p>
          </div>
        </div>

        {/* Chips flutuando na frente, fora do texto do celular */}
        <div className="px-hero3d-chip px-hero3d-chip-a">
          <span className="block text-[11px] font-bold uppercase tracking-wide text-primex-green-text">
            Carro-chefe
          </span>
          <span className="font-display text-xl font-extrabold leading-none">Sentinela</span>
        </div>
        <div className="px-hero3d-chip px-hero3d-chip-b">
          <span className="block text-[11px] font-bold uppercase tracking-wide text-primex-green-text">
            Produtos no ar
          </span>
          <span className="font-display text-base font-extrabold leading-none">10 soluções</span>
        </div>
      </div>
    </div>
  )
}
