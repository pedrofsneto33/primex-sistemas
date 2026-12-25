import Link from "next/link"
import { ArrowRight, Globe, Smartphone } from "lucide-react"
import { whatsappLink } from "@/data/site"

const cards = [
  {
    icon: Globe,
    title: "Sites e presença digital",
    text: "O cliente procura no Google, entende o que você vende e chama no WhatsApp. Página profissional, informações conferidas e botão direto para a conversa.",
    href: "/solucoes#desenvolvimento-web",
    cta: "Ver como funciona",
  },
  {
    icon: Smartphone,
    title: "Sistemas no celular",
    text: "Sistema que abre no navegador e instala como aplicativo, no Android e no iPhone. Sem loja de aplicativo, sem esperar aprovação para atualizar.",
    href: "/solucoes#apps-mobile",
    cta: "Ver como funciona",
  },
]

export default function ServicesSection() {
  return (
    <section id="servicos" className="scroll-mt-20 bg-primex-surface text-primex-ink">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-28">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primex-green-text">Sob medida</p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
          Do produto pronto ao sistema <span className="text-primex-green-text">sob medida.</span>
        </h2>
        <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-primex-gray-700">
          Além dos produtos prontos, a gente cria o que a sua empresa pedir — sistema, site, automação ou integração, do jeito que a sua equipe já trabalha.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {cards.map((card) => (
            <article
              key={card.title}
              className="flex flex-col rounded-[28px] border border-primex-line bg-primex-white p-8 shadow-[0_1px_2px_rgb(10_10_10/0.04)] md:p-10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primex-green-soft">
                <card.icon size={24} strokeWidth={2} className="text-primex-green-text" aria-hidden="true" />
              </div>
              <h3 className="mt-6 font-display text-3xl font-extrabold tracking-tight">{card.title}</h3>
              <p className="mt-3 text-[17px] leading-relaxed text-primex-gray-700">{card.text}</p>
              <div className="mt-auto pt-8">
                <Link
                  href={card.href}
                  className="inline-flex min-h-[52px] items-center gap-2 rounded-full border-2 border-primex-black bg-primex-white px-7 text-[15px] font-bold text-primex-black transition-colors hover:bg-primex-surface"
                >
                  {card.cta}
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-6 rounded-[28px] bg-primex-black p-8 text-primex-white md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-2xl">
            <h3 className="font-display text-2xl font-extrabold tracking-tight md:text-3xl">Não achou o seu caso?</h3>
            <p className="mt-2 text-[17px] leading-relaxed text-primex-gray-300">
              Conta como você trabalha hoje. A gente diz o que resolve com produto pronto, o que precisa ser sob medida — e o preço fechado antes de começar.
            </p>
          </div>
          <a
            href={whatsappLink("Olá! Quero um sistema sob medida para a minha empresa.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] shrink-0 items-center justify-center rounded-full bg-primex-green px-8 text-[15px] font-bold text-primex-black transition-colors hover:bg-primex-green-hover"
          >
            Pedir sob medida
          </a>
        </div>
      </div>
    </section>
  )
}
