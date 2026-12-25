"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import dynamic from "next/dynamic"
import { motion, useScroll, useTransform } from "motion/react"
import { ArrowRight, ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"

// Bola 3D: assinatura da marca, agora detalhe atrás do painel do produto.
const Hero3D = dynamic(() => import("@/components/home/Hero3D"), { ssr: false })
const ProductsSection = dynamic(() => import("@/components/home/ProductsSection"))
const ServicesSection = dynamic(() => import("@/components/home/ServicesSection"))
const ProcessSection = dynamic(() => import("@/components/home/ProcessSection"))
const FaqSection = dynamic(() => import("@/components/home/FaqSection"))
const CtaSection = dynamic(() => import("@/components/home/CtaSection"))

const hoje = [
  { label: "Cliente vence hoje", tag: "Cobrar" },
  { label: "Agenda de amanhã", tag: "12 horários" },
  { label: "Orçamento novo no WhatsApp", tag: "Responder" },
  { label: "Pix recebido", tag: "R$ 497" },
]

export default function Home() {
  const [showHero3D, setShowHero3D] = useState(false)
  const { scrollYProgress } = useScroll()
  const yPanel = useTransform(scrollYProgress, [0, 0.15], [0, -24])
  const yTitle = useTransform(scrollYProgress, [0, 0.15], [0, 24])

  useEffect(() => {
    const timer = window.setTimeout(() => setShowHero3D(true), 1500)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <>
      {/* HERO — base clara (Nubank), tipografia gigante (MRM) */}
      <section className="relative overflow-hidden bg-primex-offwhite text-primex-ink">
        <div className="mx-auto flex max-w-6xl flex-col items-center px-6 pb-20 pt-16 text-center md:pt-24 lg:pb-28">
          <motion.div style={{ y: yTitle }} className="flex w-full flex-col items-center">
            <p className="mb-8 flex items-center justify-center gap-3 text-[11px] font-bold uppercase tracking-[0.25em] text-primex-green sm:text-xs">
              <span className="inline-block h-px w-10 bg-primex-green" />
              Teresina · 10 anos de experiência
            </p>
            <h1 className="max-w-5xl font-display text-[13.5vw] font-bold leading-[0.98] tracking-tight sm:text-7xl lg:text-[6.5rem]">
              Tecnologia para empresas que querem{" "}
              <span className="text-primex-green">crescer.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-primex-gray-700 md:text-xl">
              Sistemas prontos e sob medida para o dia a dia da sua empresa.
              Preço publicado, teste antes de pagar onde está escrito e
              suporte seg–sex à tarde com gente de verdade.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="min-h-14 rounded-full bg-primex-black px-8 text-base font-bold text-primex-white hover:bg-primex-gray-900">
                <Link href="/#produtos">
                  Ver produtos e preços
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="min-h-14 rounded-full border-primex-black/30 bg-transparent px-8 text-base font-semibold text-primex-ink hover:bg-primex-black/5">
                <Link href="/#servicos">O que fazemos</Link>
              </Button>
            </div>
            <dl className="relative z-10 mt-14 grid w-full max-w-2xl grid-cols-3 gap-6 border-t text-center border-primex-black/15 pt-6">
              <div>
                <dt className="text-xs uppercase tracking-widest text-primex-gray-500">Produtos no ar</dt>
                <dd className="mt-1 font-display text-2xl sm:text-3xl font-bold tabular-nums">9</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-widest text-primex-gray-500">A partir de</dt>
                <dd className="mt-1 whitespace-nowrap font-display text-2xl sm:text-3xl font-bold tabular-nums">R$ 49<span className="text-base text-primex-gray-500">/mês</span></dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-widest text-primex-gray-500">Suporte</dt>
                <dd className="mt-1 whitespace-nowrap font-display text-2xl sm:text-3xl font-bold">Seg–sex</dd>
              </div>
            </dl>
          </motion.div>

          {/* Produto como herói, bola como detalhe */}
          <motion.div style={{ y: yPanel }} data-parallax="0.06" className="relative mt-16 w-full max-w-3xl text-left">
            <div aria-hidden="true" className="absolute -right-8 top-8 z-0 h-44 w-44 overflow-hidden rounded-full opacity-90 sm:-right-14 sm:h-52 sm:w-52">
              {showHero3D ? (
                <Hero3D />
              ) : (
                <div className="h-full w-full rounded-full" style={{ background: "radial-gradient(circle at 35% 35%, #69F0AE 0%, #00C853 45%, #0A0A0A 78%)" }} />
              )}
            </div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="relative z-10 rounded-[2rem] bg-primex-black p-7 text-primex-white shadow-2xl shadow-primex-black/30 md:p-9"
            >
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-primex-green">Hoje na sua empresa</p>
              <ul className="mt-6 space-y-3">
                {hoje.map((item, i) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 + i * 0.15, duration: 0.5 }}
                    className="flex items-center justify-between gap-4 rounded-2xl bg-primex-gray-900 px-5 py-4"
                  >
                    <span className="font-medium">{item.label}</span>
                    <span className="shrink-0 rounded-full bg-primex-green px-3 py-1 text-xs font-bold text-primex-black">{item.tag}</span>
                  </motion.li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-primex-gray-300">Tela de exemplo. É assim que a rotina fica: uma tela só, sem caderno.</p>
            </motion.div>
          </motion.div>
        </div>

        {/* Marquee de produtos */}
        <div className="overflow-hidden border-y border-primex-black/10 py-4" aria-hidden="true">
          <div className="primex-marquee flex w-max whitespace-nowrap">
            {[0, 1].map((n) => (
              <p key={n} className="px-4 font-display text-sm font-bold uppercase tracking-[0.25em] text-primex-gray-700">
                PrimeX Credores · EternityOS · Presença Local · CRM · Atendimento WhatsApp · Agenda Online · PrimeX Ata · Cadeira Cheia · PrimeX Fiscal ·&nbsp;
              </p>
            ))}
          </div>
        </div>
        <div className="flex justify-center py-6 text-primex-gray-500" aria-hidden="true">
          <ArrowDown className="h-5 w-5 animate-bounce" />
        </div>
      </section>

      <ServicesSection />

      {/* PROVA — cena escura tela cheia, estilo MRM */}
      <section className="relative overflow-hidden bg-primex-black px-6 py-28 text-primex-white md:py-40">
        <div className="mx-auto max-w-7xl">
          <motion.h2
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            data-scrub-title className="font-display text-[11vw] font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-[5.5rem]"
          >
            Nove produtos no ar.
            <br />
            <span className="text-primex-green">Preço na página.</span>
            <br />
            Sem promessa milagrosa.
          </motion.h2>
          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {[
              { t: "Cobrar", d: "Quem vence hoje e quem está atrasado, numa tela só — PrimeX Credores." },
              { t: "Agendar", d: "Cliente marca sozinho e recebe lembrete para faltar menos — Agenda e Cadeira Cheia." },
              { t: "Vender", d: "Google arrumado, página com WhatsApp e CRM de prospecção — Presença Local." },
            ].map((c, i) => (
              <motion.div
                key={c.t}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="rounded-[1.75rem] border border-primex-white/10 bg-primex-gray-900 p-8"
              >
                <h3 className="font-display text-3xl font-bold text-primex-green">{c.t}</h3>
                <p className="mt-3 leading-relaxed text-primex-gray-300">{c.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ProductsSection />
      <ProcessSection />
      <FaqSection />
      <CtaSection />
    </>
  )
}
