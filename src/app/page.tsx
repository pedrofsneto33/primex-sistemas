"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import dynamic from "next/dynamic"
import { ArrowRight, Sparkles } from "lucide-react"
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
      className="absolute inset-0 -z-10 overflow-hidden bg-gradient-to-br from-primex-black via-primex-dark to-primex-black"
    >
      <div
        className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 animate-pulse"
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
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {showHero3D ? <Hero3D /> : <HeroPlaceholder />}
        <div className="container mx-auto px-6 text-center relative z-10">
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full border border-primex-green/30 bg-primex-green/5 text-primex-green text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              Teresina · CNPJ · 10 anos de tecnologia
            </span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-primex-white mb-6 tracking-tight">
            PRIMEX <span className="text-primex-green">SISTEMAS</span>
          </h1>
          <p className="text-lg md:text-xl text-primex-gray-300 max-w-2xl mx-auto mb-10">
            Somos de Teresina e fazemos sistemas para quem cobra, vende e atende pelo WhatsApp: credores, funerárias, barbearias, lojas e negócios locais. Sem promessa milagrosa — produto pronto, preço na página e suporte de verdade.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-primex-green hover:bg-primex-green-hover text-primex-black font-semibold">
              <Link href="/#produtos">
                Ver Produtos
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primex-gray-700 text-primex-white hover:bg-primex-gray-900">
              <Link href="/contato">Fale Conosco</Link>
            </Button>
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0 z-10 border-t border-primex-gray-800/80 bg-primex-black/85 lg:bg-primex-black/70 lg:backdrop-blur">
          <div className="container mx-auto px-6 py-3 flex flex-wrap justify-center gap-x-6 gap-y-1 text-xs sm:text-sm text-primex-gray-300">
            <span><strong className="text-primex-white">9 produtos</strong> no ar</span>
            <span>Preço <strong className="text-primex-white">na página</strong></span>
            <span>Suporte <strong className="text-primex-white">seg–sex à tarde</strong></span>
            <span className="hidden sm:inline">Celular e computador</span>
          </div>
          <div className="overflow-hidden border-t border-primex-gray-800/60 py-2" aria-hidden="true">
            <p className="whitespace-nowrap text-center text-[11px] uppercase tracking-[0.25em] text-primex-green/80">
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
