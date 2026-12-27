import Link from "next/link"
import {
  ArrowUpRight,
  CalendarCheck,
  Check,
  ChevronDown,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Mic,
  ReceiptText,
  Scissors,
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
  ReceiptText,
}

export default function ProductsSection() {
  return (
    <section id="produtos" className="scroll-mt-20 bg-primex-white text-primex-ink">
      <div className="mx-auto max-w-[1200px] px-5 py-10 md:px-6 md:py-28">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primex-green-text">Produtos prontos</p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl md:mt-4 md:text-5xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
          Nove sistemas no ar. <span className="text-primex-green-text">Preço na página.</span>
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] md:mt-5 md:text-[17px] leading-relaxed text-primex-gray-700">
          Cada um resolve uma dor concreta da rotina. Escolha pelo seu problema, não pelo nome do sistema.
        </p>

        {/* Mobile: linha compacta expansível — nome, público, preço e link sempre visíveis */}
        <div className="mt-7 space-y-2.5 md:hidden">
          {products.map((product, index) => {
            const Icon = iconMap[product.icon] ?? Wallet
            const priceParts = product.price ? product.price.split("·").map((part) => part.trim()).filter(Boolean) : []
            const priceIdx = priceParts.findIndex((part) => part.includes("R$"))
            const priceMain = priceParts.length ? priceParts[priceIdx >= 0 ? priceIdx : 0] : "Preço sob conversa"
            const priceAlert = priceParts.find((part) => part.includes("não aberta"))
            const priceNote = priceParts.filter((_, i) => i !== (priceIdx >= 0 ? priceIdx : 0)).join(" · ")
            return (
              <article key={product.id} className="rounded-[22px] border border-primex-line bg-primex-white p-3.5 shadow-[0_1px_2px_rgb(10_10_10/0.04)]">
                <details className="px-faq group" open={index === 0}>
                  <summary className="flex min-h-12 cursor-pointer list-none items-start gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primex-green-soft">
                      <Icon size={22} strokeWidth={2} className="text-primex-green-text" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-lg font-extrabold leading-tight tracking-tight">{product.title}</span>
                      <span className="mt-0.5 block text-[13px] font-semibold leading-snug text-primex-green-text">{product.audience}</span>
                      <span className="mt-1.5 block text-sm font-extrabold leading-snug tabular-nums">{priceMain}</span>
                      {priceAlert ? <span className="mt-0.5 block text-[13px] font-semibold leading-snug text-primex-gray-700">{priceAlert}</span> : null}
                      <span className="mt-1.5 block text-[13px] font-bold text-primex-green-text underline underline-offset-4">Detalhes</span>
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primex-green-soft text-primex-green-text transition-transform group-open:rotate-180" >
                      <ChevronDown size={18} strokeWidth={2.5} aria-hidden="true" />
                    </span>
                  </summary>
                  <div className="pt-3">
                    {priceNote ? <p className="mb-2 text-[13px] font-semibold leading-snug text-primex-gray-700">{priceNote}</p> : null}
                    <p className="text-sm leading-relaxed text-primex-gray-700">{product.description}</p>
                    <ul className="mt-3 space-y-1.5">
                      {product.features.slice(0, 3).map((feature) => (
                        <li key={feature} className="flex gap-2 text-sm leading-relaxed text-primex-gray-700">
                          <Check size={17} strokeWidth={2.5} className="mt-0.5 shrink-0 text-primex-green-text" aria-hidden="true" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    {product.secondaryCtaHref && product.secondaryCtaLabel && (
                      <a href={product.secondaryCtaHref} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-primex-ink underline underline-offset-4">
                        {product.secondaryCtaLabel}
                      </a>
                    )}
                  </div>
                </details>
                <Link
                  href={product.ctaHref}
                  {...(product.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primex-green px-4 text-sm font-bold text-primex-black transition-colors hover:bg-primex-green-hover"
                >
                  {product.ctaLabel}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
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
                className="flex scroll-mt-24 flex-col rounded-[28px] border border-primex-line bg-primex-white p-8 shadow-[0_1px_2px_rgb(10_10_10/0.04)] transition-colors hover:border-primex-green"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primex-green-soft">
                  <Icon size={24} strokeWidth={2} className="text-primex-green-text" aria-hidden="true" />
                </div>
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
      </div>
    </section>
  )
}
