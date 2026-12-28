import type { Metadata } from "next"
import { ArrowRight, MessageCircle } from "lucide-react"
import ProductsSection from "@/components/home/ProductsSection"
import ServicesSection from "@/components/home/ServicesSection"
import ProcessSection from "@/components/home/ProcessSection"
import FaqSection from "@/components/home/FaqSection"
import CtaSection from "@/components/home/CtaSection"
import ProofSection from "@/components/home/ProofSection"
import { whatsappLink } from "@/data/site"

// SEO da home: Sentinela é o carro-chefe — título, descrição e OG citam
// o produto, sem prometer detecção de fraude nem integração bancária ativa.
export const metadata: Metadata = {
  title: "PrimeX Sentinela — risco Pix explicado, decisão humana | PrimeX Sistemas",
  description:
    "O PrimeX Sentinela junta os sinais de alerta de um Pix, dá uma nota de risco de 0 a 100 e mostra o motivo de cada ponto para a sua equipe decidir. Demonstração com dados fictícios, ainda sem integração bancária ativa. A PrimeX também tem produtos prontos e sistema sob medida para empresas em toda a América do Sul.",
  openGraph: {
    title: "PrimeX Sentinela — risco Pix explicado, decisão humana",
    description:
      "Nota de risco de 0 a 100 com o motivo de cada ponto, para a sua equipe decidir: liberar, conferir ou reter. Demonstração com dados fictícios, ainda sem integração bancária ativa.",
  },
  twitter: {
    card: "summary_large_image",
    title: "PrimeX Sentinela — risco Pix explicado, decisão humana",
    description:
      "Nota de risco de 0 a 100 com o motivo de cada ponto, para a sua equipe decidir: liberar, conferir ou reter. Demonstração com dados fictícios, ainda sem integração bancária ativa.",
  },
}

const motivos = [
  "Valor mais de 10x a mediana",
  "Empresa nova",
  "CNAE incompatível",
]

export default function Home() {
  return (
    <div className="bg-primex-white text-primex-ink">
      {/* HERO — PrimeX Sentinela: caso suspeito fictício, decisão da equipe. */}
      <section className="overflow-hidden">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 pb-12 pt-24 md:gap-14 md:px-6 md:pb-24 md:pt-40 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primex-green-text">
              PrimeX Sentinela
            </p>
            <h1 className="px-rise-1 mt-4 font-display text-[34px] font-extrabold leading-[1.05] tracking-tight md:mt-6 md:text-[56px] lg:text-[60px]">
              Uma empresa de 3 dias pede <span className="whitespace-nowrap">R$ 4.850.</span>{" "}
              <span className="text-primex-green-text">Você pagaria?</span>
            </h1>
            <p className="px-rise-2 mt-4 max-w-xl text-[16px] leading-relaxed text-primex-gray-700 md:mt-6 md:text-lg">
              O PrimeX Sentinela junta os sinais de alerta de um Pix, dá uma nota de risco de 0 a 100 e mostra o motivo de cada ponto. Sua equipe decide: liberar, conferir ou reter.
            </p>
            <p className="mt-4 text-[15px] font-bold leading-relaxed text-primex-ink md:text-base">
              Para financeiro de empresas, cooperativas e fintechs.
            </p>

            <div className="px-rise-3 mt-6 md:mt-8">
              <a
                href="https://sentinela.primexsistemas.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-primex-green px-8 text-center text-base font-bold leading-tight text-primex-black transition-colors hover:bg-primex-green-hover sm:w-auto"
              >
                Ver o caso suspeito
                <ArrowRight size={20} aria-hidden="true" className="shrink-0" />
              </a>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-primex-gray-700">
                Demonstração com dados fictícios, ainda sem integração bancária.
              </p>
            </div>

            <div className="mt-8 border-t border-primex-line pt-6 md:mt-10 md:pt-7">
              <p className="font-display text-xl font-extrabold leading-snug tracking-tight md:text-2xl">
                Precisa de um sistema para o seu processo?
              </p>
              <a
                href={whatsappLink("Olá! Preciso de um sistema para o meu processo.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border-2 border-primex-black bg-primex-white px-8 text-center text-base font-bold leading-tight text-primex-black transition-colors hover:bg-primex-surface sm:w-auto"
              >
                <MessageCircle size={20} aria-hidden="true" className="shrink-0" />
                Falar com a PrimeX
              </a>
            </div>
          </div>

          <article
            aria-label="Caso PX-1048"
            className="relative mx-auto w-full min-w-0 max-w-[460px] rounded-[32px] bg-primex-black p-2.5 shadow-[0_32px_64px_rgb(10_10_10/0.22)]"
          >
            <div className="overflow-hidden rounded-[24px] bg-primex-white">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 pb-4 pt-5 md:px-6">
                <p className="font-display text-sm font-extrabold tracking-tight">
                  PRIMEX<span className="text-primex-green-text"> Sentinela</span>
                </p>
                <p className="rounded-full bg-primex-green-soft px-3 py-1 text-xs font-bold text-primex-green-text">
                  Caso PX-1048
                </p>
              </div>

              <div className="border-t border-primex-line px-5 py-5 md:px-6">
                <div className="flex items-end justify-between gap-x-3">
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-primex-gray-700">
                      Valor do Pix
                    </p>
                    <p className="mt-1 whitespace-nowrap font-display text-[30px] font-extrabold leading-none tracking-tight min-[360px]:text-4xl md:text-5xl">
                      R$ 4.850
                    </p>
                  </div>
                  <p className="shrink-0 text-right">
                    <span className="block text-xs font-bold uppercase tracking-[0.16em] text-primex-gray-700">
                      Horário
                    </span>
                    <span className="mt-1 block font-display text-2xl font-extrabold leading-none">
                      02h
                    </span>
                  </p>
                </div>

                <dl className="mt-6 grid grid-cols-2 gap-3">
                  <div className="min-w-0 rounded-2xl bg-primex-surface px-4 py-3">
                    <dt className="text-xs font-bold uppercase tracking-wide text-primex-gray-700">
                      Empresa
                    </dt>
                    <dd className="mt-1 font-display text-xl font-extrabold leading-tight">
                      3 dias
                    </dd>
                  </div>
                  <div className="min-w-0 rounded-2xl bg-primex-surface px-4 py-3">
                    <dt className="text-xs font-bold uppercase tracking-wide text-primex-gray-700">
                      Nota de risco
                    </dt>
                    <dd className="mt-1 font-display text-xl font-extrabold leading-tight">
                      95<span className="text-base text-primex-gray-700">/100</span>
                    </dd>
                  </div>
                </dl>

                <div
                  className="mt-4 h-2.5 overflow-hidden rounded-full bg-primex-line"
                  role="img"
                  aria-label="Nota de risco 95 de 100"
                >
                  <div className="h-full w-[95%] rounded-full bg-primex-green" />
                </div>

                <p className="mt-5 inline-flex max-w-full rounded-full bg-primex-black px-4 py-2 text-sm font-bold leading-tight text-primex-white">
                  Reter para conferência
                </p>

                <h2 className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-primex-green-text">
                  Motivos
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {motivos.map((motivo) => (
                    <li
                      key={motivo}
                      className="flex items-start gap-3 rounded-2xl bg-primex-surface px-4 py-3 text-[15px] font-semibold leading-snug"
                    >
                      <span
                        className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-primex-green"
                        aria-hidden="true"
                      />
                      <span className="min-w-0">{motivo}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </div>

        {/* VÍDEO UGC — leve: preload none, só baixa ao dar play. */}
        <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-5 pb-14 md:grid-cols-[1fr_auto] md:gap-14 md:px-6 md:pb-24">
          <div className="min-w-0">
            <h2 className="font-display text-2xl font-extrabold leading-tight tracking-tight md:text-4xl">
              Veja o caso em 21 segundos.
            </h2>
            <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-primex-gray-700 md:text-lg">
              Um Pix suspeito, a nota de risco e o motivo de cada ponto — para sua equipe decidir sem achismo.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-primex-gray-700">
              Demonstração com dados fictícios, ainda sem integração bancária.
            </p>
          </div>
          <figure className="mx-auto w-full min-w-0 max-w-[320px] md:mx-0">
            <div className="overflow-hidden rounded-[28px] bg-primex-black shadow-[0_24px_48px_rgb(10_10_10/0.20)]">
              <video
                className="block aspect-[9/16] w-full object-cover"
                width={720}
                height={1280}
                controls
                playsInline
                preload="none"
                poster="/images/sentinela-ugc-poster.jpg"
                aria-label="Vídeo do PrimeX Sentinela: caso suspeito de Pix com nota de risco explicada"
              >
                <source src="/videos/sentinela-ugc-web.mp4" type="video/mp4" />
                Seu navegador não reproduz vídeo. Veja a demonstração em sentinela.primexsistemas.com.
              </video>
            </div>
            <figcaption className="mt-3 text-center text-sm text-primex-gray-700">
              PrimeX Sentinela — demonstração com dados fictícios.
            </figcaption>
          </figure>
        </div>

        {/* INTEGRAÇÃO E USOS — bloco curto aprovado, variante sem preço. */}
        <div className="mx-auto max-w-[1200px] px-5 pb-14 md:px-6 md:pb-24">
          <div className="grid min-w-0 gap-8 rounded-[28px] border border-primex-line bg-primex-surface p-6 md:p-10 lg:grid-cols-2 lg:gap-14">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primex-green-text">
                Integração e usos do Sentinela
              </p>
              <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight md:text-4xl">
                PrimeX Sentinela — risco Pix com decisão humana
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-primex-gray-700 md:text-lg">
                Avaliação de risco transacional explicável, integrada à sua fintech por API/webhook. Começa com piloto sombra de 30 dias: avalia e registra, sem decidir e sem movimentar Pix, e termina com relatório de precisão, recall e falso positivo nos seus dados. Hoje não há integração bancária ativa — a integração é construída com a empresa parceira, com sandbox, dados rotulados, LGPD e contrato.
              </p>
              <a
                href="https://sentinela.primexsistemas.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-primex-green px-8 text-center text-base font-bold leading-tight text-primex-black transition-colors hover:bg-primex-green-hover sm:w-auto"
              >
                Conhecer o Sentinela
                <ArrowRight size={20} aria-hidden="true" className="shrink-0" />
              </a>
            </div>
            <div className="min-w-0">
              <h3 className="font-display text-xl font-extrabold leading-tight tracking-tight md:text-2xl">
                Onde o Sentinela ajuda a sua equipe a decidir
              </h3>
              <p className="mt-4 text-[16px] leading-relaxed text-primex-gray-700 md:text-lg">
                Avaliação de risco explicável para quem paga, repassa ou desembolsa: fornecedor novo, TED, boleto e transferência com sinais adaptados a cada trilho, cadastro com padrão de risco, marketplace, financeira e fila de análise de cooperativa. Cada alerta vem com os motivos em português e a decisão é sempre de uma pessoa da sua equipe, registrada com justificativa.
              </p>
              <p className="mt-5 rounded-2xl bg-primex-white px-5 py-4 text-[15px] font-semibold leading-relaxed text-primex-ink">
                O Sentinela não movimenta Pix, não consulta banco sozinho, não prova crime, não substitui PLD/compliance e não bloqueia ninguém sozinho.
              </p>
            </div>
          </div>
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
