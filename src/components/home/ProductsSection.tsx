import Link from "next/link"
import {
  ArrowUpRight,
  Calculator,
  CalendarCheck,
  Check,
  ChevronDown,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Mic,
  ReceiptText,
  Scissors,
  ShieldCheck,
  TrendingUp,
  Wallet,
  type LucideIcon,
} from "lucide-react"
import { products } from "@/data/products"

const iconMap: Record<string, LucideIcon> = {
  Wallet,
  HeartHandshake,
  MapPin,
  TrendingUp,
  MessageCircle,
  CalendarCheck,
  Mic,
  Scissors,
  ShieldCheck,
  ReceiptText,
}

function PriceText({ text }: { text: string }) {
  const parts = text.split(/(ou\s+R\$\s?[\d.,]+(?:\/(?:mês|ano))?|R\$\s?[\d.,]+(?:\/(?:mês|ano))?)/g).filter(Boolean)
  return (
    <>
      {parts.map((part, index) =>
        part.includes("R$") ? (
          <span key={index} className="whitespace-nowrap">{part}</span>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  )
}

export default function ProductsSection() {
  return (
    <section id="produtos" className="scroll-mt-20 bg-primex-white text-primex-ink">
      <div className="mx-auto max-w-[1200px] px-5 py-10 md:px-6 md:py-28">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-primex-green-text md:tracking-[0.2em]">Produtos prontos</p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl md:mt-4 md:text-5xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
          Dez soluções. <span className="text-primex-green-text">Começando pelo Sentinela.</span>
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] md:mt-5 md:text-[17px] leading-relaxed text-primex-gray-700">
          O carro-chefe é o PrimeX Sentinela, em demonstração com dados fictícios e preço sob conversa. Os demais produtos seguem com preço na página: escolha pelo seu problema, não pelo nome do sistema.
        </p>

        {/* Mobile: linha compacta expansível — nome, público, preço e link sempre visíveis */}
        <div className="mt-7 space-y-3 md:hidden">
          {products.map((product, index) => {
            const Icon = iconMap[product.icon] ?? Wallet
            const priceParts = product.price ? product.price.split("·").map((part) => part.trim()).filter(Boolean) : []
            const priceIdx = priceParts.findIndex((part) => part.includes("R$"))
            const priceMain = priceParts.length ? priceParts[priceIdx >= 0 ? priceIdx : 0] : "Preço sob conversa"
            const priceAlert = priceParts.find((part) => part.includes("não aberta"))
            // O alerta já aparece sob o preço no resumo sempre visível; fora
            // do detalhe para não duplicar (ex.: CRM "Contratação ainda não aberta").
            const priceNote = priceParts
              .filter((part, i) => i !== (priceIdx >= 0 ? priceIdx : 0) && part !== priceAlert)
              .join(" · ")
            return (
              <article key={product.id} className="overflow-hidden rounded-[24px] border border-primex-line bg-primex-white shadow-[0_8px_24px_rgb(10_10_10/0.05)]">
                <details className="px-faq group" open={index === 0}>
                  <summary className="cursor-pointer list-none rounded-[24px] p-4 pb-3 outline-none focus-visible:ring-2 focus-visible:ring-primex-green focus-visible:ring-inset">
                    <span className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-primex-green-soft">
                        <Icon size={20} strokeWidth={2} className="text-primex-green-text" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1 pt-0.5">
                        {/* h3 também no mobile: sem ele a navegação por títulos perdia os dez produtos (o h3 desktop está em grade oculta). */}
                        {product.id === "primex-sentinela" ? (
                          <span className="mb-1.5 inline-block rounded-full bg-primex-green px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-primex-black">Carro-chefe</span>
                        ) : null}
                        <h3 className="block text-balance font-display text-[17px] font-extrabold leading-tight tracking-tight">{product.title}</h3>
                        <span className="mt-1 block text-pretty text-[13px] font-medium leading-snug text-primex-gray-700">{product.audience}</span>
                      </span>
                    </span>
                    <span className="mt-3.5 flex min-h-11 items-center justify-between gap-3 border-t border-primex-line pt-3">
                      <span className="min-w-0">
                        <span className="block text-pretty font-display text-sm min-[360px]:text-[15px] font-extrabold leading-snug tabular-nums"><PriceText text={priceMain} /></span>
                        {priceAlert ? <span className="mt-1 block text-xs font-semibold leading-snug text-primex-gray-700">{priceAlert}</span> : null}
                      </span>
                      <span className="inline-flex h-11 min-w-[104px] shrink-0 items-center justify-center gap-1 rounded-full bg-primex-green-soft px-3 text-[13px] font-bold text-primex-green-text">
                        Detalhes
                        <ChevronDown size={16} strokeWidth={2.5} aria-hidden="true" className="transition-transform group-open:rotate-180" />
                      </span>
                    </span>
                  </summary>
                  <div className="mx-4 border-t border-primex-line pb-1 pt-3.5">
                    {priceNote ? (
                      <p className="rounded-2xl bg-primex-green-soft px-3.5 py-3 text-[13px] font-semibold leading-relaxed text-primex-ink">
                        {priceNote}
                      </p>
                    ) : null}
                    <div className="mt-3.5 space-y-2.5 text-sm leading-[1.65] text-primex-gray-700">
                      {product.description.split(/(?<=[.!])\s+/).map((sentence) => (
                        <p key={sentence} className="text-pretty">{sentence}</p>
                      ))}
                    </div>
                    <ul className="mt-4 divide-y divide-primex-line overflow-hidden rounded-2xl border border-primex-line bg-primex-offwhite">
                      {product.features.slice(0, 3).map((feature) => (
                        <li key={feature} className="flex gap-2.5 px-3.5 py-3 text-sm leading-snug text-primex-gray-700">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primex-green-soft">
                            <Check size={13} strokeWidth={3} className="text-primex-green-text" aria-hidden="true" />
                          </span>
                          <span className="min-w-0 text-pretty">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    {product.secondaryCtaHref && product.secondaryCtaLabel && (
                      <a href={product.secondaryCtaHref} className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-primex-ink underline underline-offset-4">
                        {product.secondaryCtaLabel}
                      </a>
                    )}
                  </div>
                </details>
                <div className="px-4 pb-4 pt-3">
                  <Link
                    href={product.ctaHref}
                    {...(product.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex min-h-12 w-full items-center justify-center gap-1.5 rounded-full bg-primex-green px-3 text-center text-sm font-bold leading-tight text-primex-black transition-colors hover:bg-primex-green-hover"
                  >
                    {product.ctaLabel}
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-12 hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
            const Icon = iconMap[product.icon] ?? Wallet
            return (
              <article
                key={product.id}
                id={product.id}
                className={`flex scroll-mt-24 flex-col rounded-[28px] border bg-primex-white p-8 shadow-[0_1px_2px_rgb(10_10_10/0.04)] transition-colors hover:border-primex-green ${product.id === "primex-sentinela" ? "border-2 border-primex-green" : "border-primex-line"}`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primex-green-soft">
                  <Icon size={24} strokeWidth={2} className="text-primex-green-text" aria-hidden="true" />
                </div>
                {product.id === "primex-sentinela" ? (
                  <p className="mt-6"><span className="inline-block rounded-full bg-primex-green px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-primex-black">Carro-chefe</span></p>
                ) : null}
                <p className="mt-6 text-sm font-semibold text-primex-green-text">{product.audience}</p>
                <h3 className="mt-2 font-display text-[28px] font-extrabold leading-tight tracking-tight">{product.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-primex-gray-700">{product.description}</p>
                <ul className="mt-5 space-y-2">
                  {product.features.slice(0, 3).map((feature) => (
                    <li key={feature} className="flex gap-2 text-sm leading-relaxed text-primex-gray-700">
                      <Check size={18} strokeWidth={2.5} className="mt-0.5 shrink-0 text-primex-green-text" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  {product.price ? (
                    <>
                      <p className="font-display text-xl font-extrabold leading-snug tabular-nums">
                        {product.price.split("·")[0].trim()}
                      </p>
                      {product.price.includes("·") && (
                        <p className="mt-1 text-sm leading-relaxed text-primex-gray-700">
                          {product.price.split("·").slice(1).join("·").trim()}
                        </p>
                      )}
                    </>
                  ) : (
                    <p className="font-display text-xl font-extrabold leading-snug">Preço sob conversa</p>
                  )}
                  <Link
                    href={product.ctaHref}
                    {...(product.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="mt-4 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-primex-green px-4 text-sm font-bold text-primex-black transition-colors hover:bg-primex-green-hover"
                  >
                    {product.ctaLabel}
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                  {product.secondaryCtaHref && product.secondaryCtaLabel && (
                    <a
                      href={product.secondaryCtaHref}
                      className="mt-2 inline-flex min-h-11 w-full items-center justify-center text-sm font-semibold text-primex-ink underline underline-offset-4 transition-colors hover:text-primex-green-text"
                    >
                      {product.secondaryCtaLabel}
                    </a>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        {/* Ferramenta gratuita: app, abre direto na calculadora (sem landing). */}
        <div className="mt-6 flex flex-col gap-4 rounded-[24px] border border-primex-line bg-primex-offwhite p-5 md:mt-8 md:flex-row md:items-center md:justify-between md:p-6">
          <div className="flex min-w-0 items-start gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-primex-green-soft">
              <Calculator size={22} strokeWidth={2} className="text-primex-green-text" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primex-green-text">Ferramenta gratuita</p>
              <h3 className="mt-1 font-display text-lg font-extrabold leading-tight tracking-tight">PrimeX Preço Certo</h3>
              <p className="mt-1 text-sm leading-relaxed text-primex-gray-700">Calcule o preço sem prejuízo, grátis — abre direto na calculadora.</p>
            </div>
          </div>
          <a
            href="https://preco.primexsistemas.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-1.5 rounded-full bg-primex-green px-5 text-center text-sm font-bold leading-tight text-primex-black transition-colors hover:bg-primex-green-hover md:w-auto"
          >
            Abrir o Preço Certo
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
