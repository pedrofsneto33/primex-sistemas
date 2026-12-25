"use client"

import Link from "next/link"
import { useState } from "react"
import { motion } from "motion/react"
import { ArrowUpRight, Download } from "lucide-react"
import { products } from "@/data/products"

// Cards grandes alternando preto/branco/verde (Nubank), dor + preço
// em destaque, detalhe completo preservado dentro do card.
const themes = [
  { card: "bg-primex-black text-primex-white", sub: "text-primex-gray-300", feat: "text-primex-gray-500", btn: "bg-primex-green text-primex-black hover:bg-primex-green-hover", num: "text-primex-green" },
  { card: "bg-primex-white text-primex-ink border border-primex-black/10", sub: "text-primex-gray-700", feat: "text-primex-gray-500", btn: "bg-primex-black text-primex-white hover:bg-primex-gray-900", num: "text-primex-green" },
  { card: "bg-primex-green text-primex-black", sub: "text-primex-black/80", feat: "text-primex-black/70", btn: "bg-primex-black text-primex-white hover:bg-primex-gray-900", num: "text-primex-black" },
]

const featuredIds = ["primex-credores", "cadeira-cheia", "presenca-local"]
const featured = featuredIds.flatMap((id) => products.filter((p) => p.id === id))
const others = products.filter((p) => !featuredIds.includes(p.id))

export default function ProductsSection() {
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? [...featured, ...others] : featured
  return (
    <section id="produtos" className="scroll-mt-16 bg-primex-offwhite px-6 py-24 text-primex-ink md:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="font-display text-[11vw] font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-[5rem]"
        >
          Produtos<span className="text-primex-green">.</span>
        </motion.h2>
        <p className="mt-6 max-w-2xl text-lg text-primex-gray-700">
          Nove sistemas no ar, criados e mantidos pela PrimeX em Teresina.
          Veja os três principais ou abra a lista completa.
        </p>
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {visible.map((product, index) => {
            const t = themes[index % 3]
            return (
              <motion.article
                key={product.id}
                id={product.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6 }}
                className={`scroll-mt-24 flex flex-col rounded-[2rem] p-8 md:p-10 ${t.card} ${index === 0 ? "lg:col-span-2" : ""}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className={`font-display text-sm font-bold tabular-nums ${t.num}`}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={`text-right text-sm font-medium ${t.sub}`}>{product.audience}</span>
                </div>
                <h3 className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">{product.title}</h3>
                <p className={`mt-4 max-w-2xl leading-relaxed ${t.sub}`}>{product.description}</p>
                <p className={`mt-4 text-sm leading-relaxed ${t.feat}`}>{product.features.join(" · ")}</p>
                <div className="mt-auto pt-8">
                  <p className="font-display text-xl font-bold leading-snug tabular-nums md:text-2xl">{product.price ?? "Preço sob conversa"}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <Link href={product.ctaHref} {...(product.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 font-semibold transition-colors ${t.btn}`}>
                      {product.ctaLabel}
                      <ArrowUpRight size={18} />
                    </Link>
                    {product.secondaryCtaHref && product.secondaryCtaLabel && (
                      <a href={product.secondaryCtaHref} className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4 opacity-80 hover:opacity-100">
                        <Download size={16} />
                        {product.secondaryCtaLabel}
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
        <button type="button" onClick={() => setShowAll((v) => !v)} aria-expanded={showAll} className="mt-10 inline-flex min-h-12 items-center rounded-full border border-primex-black/30 px-6 py-3 font-semibold hover:bg-primex-black/5">
          {showAll ? "Mostrar menos" : `Ver todos os ${products.length} produtos`}
        </button>
        <p className="mt-10 max-w-2xl text-primex-gray-700">
          Não achou o seu caso? Além dos produtos prontos, a gente cria sob
          medida o que a sua empresa pedir — sistema, site, automação ou
          integração. Conversa primeiro, preço fechado antes de começar.
        </p>
      </div>
    </section>
  )
}
