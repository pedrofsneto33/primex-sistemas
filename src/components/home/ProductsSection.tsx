import Link from "next/link"
import {
  ArrowUpRight,
  CalendarCheck,
  Check,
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
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-28">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primex-green-text">Produtos prontos</p>
        <h2 className="mt-4 max-w-2xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
          Nove sistemas no ar. <span className="text-primex-green-text">Preço na página.</span>
        </h2>
        <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-primex-gray-700">
          Cada um resolve uma dor concreta da rotina. Escolha pelo seu problema, não pelo nome do sistema.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
