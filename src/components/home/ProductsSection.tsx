import Link from "next/link"
import { ArrowUpRight, Download } from "lucide-react"
import { products } from "@/data/products"

// Índice editorial de produtos: lista numerada com preço à direita,
// sem grade de cards iguais nem ícone decorativo.
export default function ProductsSection() {
  return (
    <section id="produtos" className="scroll-mt-16 bg-primex-dark px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-4 flex items-baseline justify-between gap-6 border-b-2 border-primex-white pb-5">
          <h2 className="font-display text-4xl font-bold uppercase leading-none tracking-tight text-primex-white sm:text-6xl">
            Produtos
            <span className="text-primex-green">.</span>
          </h2>
          <p className="hidden max-w-xs text-right text-sm leading-snug text-primex-gray-300 md:block">
            Nove sistemas no ar, criados e mantidos pela PrimeX em Teresina.
            Preço publicado, sem promessa milagrosa.
          </p>
          <span className="font-display text-lg font-bold text-primex-green md:hidden">
            09
          </span>
        </div>

        <ol>
          {products.map((product, index) => (
            <li
              key={product.id}
              id={product.id}
              className="scroll-mt-24 border-b border-primex-gray-800 py-8 md:py-10"
            >
              <div className="grid gap-5 md:grid-cols-12 md:gap-8">
                <div className="flex items-start gap-4 md:col-span-5">
                  <span className="pt-1 font-display text-sm font-bold tabular-nums text-primex-green">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-3xl font-bold leading-tight text-primex-white md:text-4xl">
                      {product.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-primex-green">
                      {product.audience}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-4">
                  <p className="leading-relaxed text-primex-gray-300">
                    {product.description}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-primex-gray-500">
                    {product.features.join(" · ")}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-4 md:col-span-3 md:items-end md:text-right">
                  {product.price ? (
                    <p className="font-display text-lg font-bold leading-snug tabular-nums text-primex-white">
                      {product.price}
                    </p>
                  ) : (
                    <p className="font-display text-lg font-bold text-primex-gray-500">
                      Preço sob conversa
                    </p>
                  )}
                  <Link
                    href={product.ctaHref}
                    {...(product.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="inline-flex min-h-12 items-center gap-2 bg-primex-green px-5 py-3 font-semibold text-primex-black transition-colors hover:bg-primex-green-hover"
                  >
                    {product.ctaLabel}
                    <ArrowUpRight size={18} />
                  </Link>
                  {product.secondaryCtaHref && product.secondaryCtaLabel && (
                    <a
                      href={product.secondaryCtaHref}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primex-green underline decoration-primex-green/40 underline-offset-4 hover:decoration-primex-green"
                    >
                      <Download size={16} />
                      {product.secondaryCtaLabel}
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-primex-gray-500">
          Não achou o seu caso na lista? A gente também faz sistema sob medida
          para gestão, atendimento e agenda — conversa primeiro, preço fechado
          antes de começar.
        </p>
      </div>
    </section>
  )
}
