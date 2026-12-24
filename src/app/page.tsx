"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import dynamic from "next/dynamic"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

// Bola 3D: chunk próprio, montada só depois que a página pinta e o navegador
// fica ocioso — texto e botões aparecem primeiro, principalmente no celular.
const Hero3D = dynamic(() => import("@/components/home/Hero3D"), {
  ssr: false,
})

// Seções abaixo da dobra em chunks separados: o JS inicial carrega só o hero.
const ProductsSection = dynamic(
  () => import("@/components/home/ProductsSection")
)
const ServicesSection = dynamic(
  () => import("@/components/home/ServicesSection")
)
const ProcessSection = dynamic(() => import("@/components/home/ProcessSection"))
const FaqSection = dynamic(() => import("@/components/home/FaqSection"))
const CtaSection = dynamic(() => import("@/components/home/CtaSection"))

function HeroPlaceholder() {
  // Bola provisória em CSS puro enquanto o 3D não monta: visual presente
  // desde o primeiro quadro, sem custo de GPU.
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden bg-gradient-to-br from-primex-black via-primex-dark to-primex-black"
    >
      <div
        className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 animate-pulse"
        style={{
          background:
            "radial-gradient(circle at 35% 35%, #69F0AE 0%, #00C853 45%, #0A0A0A 78%)",
        }}
      />
    </div>
  )
}

export default function Home() {
  const [showHero3D, setShowHero3D] = useState(false)

  useEffect(() => {
    let idleId: number | undefined
    const timer = window.setTimeout(() => setShowHero3D(true), 1500)
    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(
        () => {
          window.clearTimeout(timer)
          setShowHero3D(true)
        },
        { timeout: 1500 }
      )
    }
    return () => {
      window.clearTimeout(timer)
      if (idleId !== undefined && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId)
      }
    }
  }, [])

  return (
    <>
      <section className="relative flex min-h-screen items-center overflow-hidden">
        {/* Bola giratória deslocada para a direita: assinatura da marca,
            sem ficar atrás do texto como papel de parede genérico */}
        <div className="absolute inset-x-0 top-0 h-[52%] opacity-50 sm:opacity-60 lg:inset-y-0 lg:left-auto lg:right-0 lg:h-auto lg:w-[58%] lg:opacity-100">
          {showHero3D ? <Hero3D /> : <HeroPlaceholder />}
        </div>
        <div className="container relative z-10 mx-auto px-6 pb-40 pt-28 lg:pb-48">
          <p className="mb-8 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.25em] sm:text-xs text-primex-green">
            <span className="inline-block h-px w-10 bg-primex-green" />
            Teresina · 10 anos de tecnologia
          </p>
          <h1 className="max-w-3xl font-display text-[13vw] font-bold uppercase leading-[0.95] tracking-tight text-primex-white sm:text-7xl lg:text-8xl">
            Cobrar, agendar
            <br />
            e vender<span className="text-primex-green">.</span>
            <br />
            <span className="text-primex-gray-500">Sem caderno.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-primex-gray-100 md:text-xl">
            Nove sistemas prontos para quem empresta, funerária, barbearia,
            loja e negócio local. Preço publicado na página, teste antes de
            pagar onde está escrito, e suporte seg–sex à tarde com gente de
            verdade.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="min-h-14 rounded-none bg-primex-green px-8 text-base font-bold text-primex-black hover:bg-primex-green-hover">
              <Link href="/#produtos">
                Ver os 9 produtos e preços
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="min-h-14 rounded-none border-primex-gray-700 px-8 text-base font-semibold text-primex-white hover:bg-primex-gray-900">
              <Link href="/contato">Falar com a PrimeX</Link>
            </Button>
          </div>
          <dl className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-primex-gray-800 pt-6">
            <div>
              <dt className="text-xs uppercase tracking-widest text-primex-gray-500">Produtos no ar</dt>
              <dd className="mt-1 font-display text-3xl font-bold tabular-nums text-primex-white">9</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-widest text-primex-gray-500">A partir de</dt>
              <dd className="mt-1 font-display text-3xl font-bold tabular-nums text-primex-white">R$ 49<span className="text-base text-primex-gray-500">/mês</span></dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-widest text-primex-gray-500">Suporte</dt>
              <dd className="mt-1 font-display text-3xl font-bold text-primex-white">Seg–sex</dd>
            </div>
          </dl>
        </div>

        <div className="absolute bottom-0 inset-x-0 z-10 border-t border-primex-gray-800 bg-primex-black/90">
          {/* Faixa decorativa: overflow-hidden, não auto — com auto ela
              arrastava de lado no celular (página "solta", 24/12/2026). */}
          <div className="overflow-hidden py-3" aria-hidden="true">
            <p className="whitespace-nowrap px-6 text-[11px] font-semibold uppercase tracking-[0.25em] text-primex-gray-300">
              PrimeX Credores · EternityOS · Presença Local · CRM · Atendimento WhatsApp · Agenda Online · PrimeX Ata · Cadeira Cheia · PrimeX Fiscal
            </p>
          </div>
        </div>
      </section>

      <ProductsSection />
      <ServicesSection />
      <ProcessSection />
      <FaqSection />
      <CtaSection />
    </>
  )
}
