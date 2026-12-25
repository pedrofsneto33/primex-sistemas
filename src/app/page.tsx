import Link from "next/link"
import { ArrowRight, CalendarCheck, MessageCircle, Wallet } from "lucide-react"
import ProductsSection from "@/components/home/ProductsSection"
import ServicesSection from "@/components/home/ServicesSection"
import ProcessSection from "@/components/home/ProcessSection"
import FaqSection from "@/components/home/FaqSection"
import CtaSection from "@/components/home/CtaSection"
import { whatsappLink } from "@/data/site"

const fazemos = [
  { label: "Produtos prontos para usar", tag: "9 no ar", icon: Wallet },
  { label: "Sistema sob medida", tag: "Do seu jeito", icon: CalendarCheck },
  { label: "Sites e presença digital", tag: "Google", icon: MessageCircle },
  { label: "Automação e integrações", tag: "Rotina", icon: Wallet },
]

const hoje = [
  { label: "Cliente vence hoje", tag: "Cobrar", icon: Wallet },
  { label: "Agenda de amanhã", tag: "12 horários", icon: CalendarCheck },
  { label: "Orçamento novo no WhatsApp", tag: "Responder", icon: MessageCircle },
  { label: "Pix recebido", tag: "R$ 497", icon: Wallet },
]

const prova = ["9 produtos no ar", "Sistema sob medida", "Suporte seg a sex"]

export default function Home() {
  return (
    <div className="bg-primex-white text-primex-ink">
      {/* HERO — posicionamento: tecnologia + sob medida. Texto à esquerda, oferta à direita. */}
      <section className="overflow-hidden">
        <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-6 pb-16 pt-32 md:pb-24 md:pt-40 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primex-green-text">
              Teresina · 10 anos de experiência
            </p>
            <h1 className="px-rise-1 mt-6 font-display text-[36px] font-extrabold leading-[1.05] tracking-tight md:text-[56px] lg:text-[60px]">
              Tecnologia para empresas que querem <span className="text-primex-green-text">crescer.</span>
            </h1>
            <p className="px-rise-2 mt-6 max-w-xl text-[17px] leading-relaxed text-primex-gray-700 md:text-lg">
              Produtos prontos para a rotina da sua empresa — e, além deles, criamos sob medida o que você pedir: sistema, site, automação ou integração.
            </p>
            <div className="px-rise-3 mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/#produtos"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-primex-green px-8 text-base font-bold text-primex-black transition-colors hover:bg-primex-green-hover"
              >
                Ver produtos e preços
                <ArrowRight size={20} aria-hidden="true" />
              </Link>
              <a
                href={whatsappLink("Olá! Quero um sistema sob medida da PrimeX.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border-2 border-primex-black bg-primex-white px-8 text-base font-bold text-primex-black transition-colors hover:bg-primex-surface"
              >
                <MessageCircle size={20} aria-hidden="true" />
                Pedir sistema sob medida
              </a>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-primex-line pt-6 text-[15px] font-semibold">
              {prova.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-primex-green" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Visual: celular com a rotina sobre fundo verde clarinho. Tela de exemplo, sem foto genérica. */}
          <div className="relative mx-auto w-full max-w-[460px] pb-8" aria-hidden="true">
            <div className="absolute inset-y-10 right-0 w-[82%] rounded-[32px] bg-primex-green-soft" />
            <div className="relative w-[340px] max-w-full rounded-[40px] bg-primex-black p-2.5 shadow-[0_24px_48px_rgb(10_10_10/0.18)]">
              <div className="overflow-hidden rounded-[32px] bg-primex-white">
                <div className="flex items-center justify-between px-5 pb-2 pt-4">
                  <span className="font-display text-sm font-extrabold tracking-tight">
                    PRIMEX<span className="text-primex-green-text"> Sistemas</span>
                  </span>
                  <span className="h-1.5 w-10 rounded-full bg-primex-line" />
                </div>
                <p className="px-5 text-xs font-bold uppercase tracking-[0.18em] text-primex-green-text">O que a PrimeX faz</p>
                <ul className="space-y-2.5 px-4 py-4">
                  {fazemos.map((item) => (
                    <li key={item.label} className="flex items-center gap-3 rounded-2xl bg-primex-surface px-4 py-3">
                      <item.icon size={20} strokeWidth={2} className="shrink-0 text-primex-green-text" />
                      <span className="min-w-0 flex-1 text-sm font-semibold leading-snug">{item.label}</span>
                      <span className="shrink-0 rounded-full bg-primex-green px-2.5 py-1 text-[11px] font-bold text-primex-black">
                        {item.tag}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="px-5 pb-5 text-xs leading-relaxed text-primex-gray-700">
                  Produto pronto ou sob medida: a PrimeX monta do jeito da sua empresa.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ROTINA — a rotina resolvida, não a tecnologia */}
      <section className="bg-primex-white">
        <div className="mx-auto max-w-[1200px] px-6 pb-16 md:pb-28">
          <div className="rounded-[32px] bg-primex-black px-8 py-12 text-primex-white md:px-14 md:py-16">
            <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-primex-green">Hoje na sua empresa</p>
                <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
                  Você abre o celular e já sabe o que fazer.
                </h2>
                <p className="mt-5 max-w-md text-[17px] leading-relaxed text-primex-gray-300">
                  Quem vence hoje, quem marcou amanhã, quem pediu orçamento. Tudo numa tela só.
                </p>
              </div>
              <ul className="space-y-3">
                {hoje.map((item) => (
                  <li
                    key={item.label}
                    className="flex min-h-[64px] items-center gap-4 rounded-3xl bg-primex-gray-900 px-6 py-4"
                  >
                    <item.icon size={24} strokeWidth={2} className="shrink-0 text-primex-green" aria-hidden="true" />
                    <span className="flex-1 text-[16px] font-semibold">{item.label}</span>
                    <span className="shrink-0 rounded-full bg-primex-green px-3 py-1.5 text-xs font-bold text-primex-black">
                      {item.tag}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ProductsSection />
      <ServicesSection />
      <ProcessSection />

      {/* MANIFESTO — tipografia grande, respiro, sem card */}
      <section className="bg-primex-white">
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-32">
          <p className="max-w-4xl font-display text-4xl font-extrabold leading-[1.1] tracking-tight md:text-6xl">
            Tecnologia não é sobre código. É sobre <span className="text-primex-green-text">tempo que você não perde.</span>
          </p>
        </div>
      </section>

      <FaqSection />
      <CtaSection />
    </div>
  )
}
