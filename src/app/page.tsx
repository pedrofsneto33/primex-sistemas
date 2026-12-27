import Link from "next/link"
import { ArrowRight, MessageCircle } from "lucide-react"
import ProductsSection from "@/components/home/ProductsSection"
import ServicesSection from "@/components/home/ServicesSection"
import ProcessSection from "@/components/home/ProcessSection"
import FaqSection from "@/components/home/FaqSection"
import CtaSection from "@/components/home/CtaSection"
import Hero3D from "@/components/home/Hero3D"
import ProofSection from "@/components/home/ProofSection"
import { whatsappLink } from "@/data/site"

const prova = ["9 produtos no ar", "Website, app e sistema sob medida", "Toda a América do Sul", "Suporte seg a sex"]

export default function Home() {
  return (
    <div className="bg-primex-white text-primex-ink">
      {/* HERO — posicionamento: tecnologia + sob medida. Texto à esquerda, oferta à direita. */}
      <section className="overflow-hidden">
        <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-5 pb-10 pt-24 md:gap-14 md:px-6 md:pb-24 md:pt-40 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primex-green-text">
              Atendimento em toda a América do Sul · 10 anos de experiência
            </p>
            <h1 className="px-rise-1 mt-4 font-display text-[34px] md:mt-6 font-extrabold leading-[1.05] tracking-tight md:text-[56px] lg:text-[60px]">
              Tecnologia para empresas que querem <span className="text-primex-green-text">crescer.</span>
            </h1>
            <p className="px-rise-2 mt-4 max-w-xl text-[16px] md:mt-6 md:text-[17px] leading-relaxed text-primex-gray-700 md:text-lg">
              Produtos prontos para a rotina da sua empresa — e, quando nenhum pronto resolve, desenhamos e construímos sob medida: website, aplicativo instalável no celular, sistema interno ou automação para o seu processo. Atendemos empresas em toda a América do Sul, de forma remota, em português, espanhol e inglês.
            </p>
            <div className="px-rise-3 mt-6 flex flex-col gap-2.5 md:mt-10 md:gap-4 md:gap-4 sm:flex-row">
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
            <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-primex-line pt-5 text-sm md:mt-10 md:flex md:flex-wrap md:gap-x-8 md:gap-y-3 md:pt-6 md:text-[15px] font-semibold">
              {prova.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-primex-green" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <Hero3D />
        </div>
      </section>

      {/* PROVAS REAIS — mini-vídeos interativos dos produtos, nada genérico */}
      <ProofSection />

      <ProductsSection />
      <ServicesSection />
      <ProcessSection />

      {/* MANIFESTO — tipografia grande, respiro, sem card */}
      <section className="bg-primex-white">
        <div className="mx-auto max-w-[1200px] px-5 py-12 md:px-6 md:py-32">
          <p className="max-w-4xl font-display text-3xl font-extrabold leading-[1.12] md:text-6xl tracking-tight">
            Tecnologia não é sobre código. É sobre <span className="text-primex-green-text">tempo que você não perde.</span>
          </p>
        </div>
      </section>

      <FaqSection />
      <CtaSection />
    </div>
  )
}
