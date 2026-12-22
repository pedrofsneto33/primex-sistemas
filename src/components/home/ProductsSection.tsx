"use client"

import { motion } from "motion/react"
import {
  Wallet,
  HeartHandshake,
  MapPin,
  TrendingUp,
  MessageCircle,
  CalendarCheck,
  Mic,
  Scissors,
  ReceiptText,
  Download,
  Check,
  ArrowRight,
  type LucideIcon,
} from "lucide-react"
import Link from "next/link"
import { Card } from "@/components/ui/card"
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
    <section id="produtos" className="py-24 px-6 bg-primex-dark relative overflow-hidden scroll-mt-16">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primex-green/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 mb-4 rounded-full border border-primex-green/30 bg-primex-green/5 text-primex-green text-sm font-medium"
          >
            Produtos Primex
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl font-bold text-primex-white mb-4"
          >
            NOSSOS <span className="text-primex-green">PRODUTOS</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-primex-gray-300 text-lg max-w-2xl mx-auto"
          >
            Nove sistemas prontos, criados e mantidos pela Primex: cobrança,
            funerária, barbearia, cadastro fiscal, reunião e negócio local.
            Preço na página, sem promessa milagrosa.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {products.map((product, index) => {
            const Icon = iconMap[product.icon] ?? Wallet
            return (
              <motion.div
                key={product.id}
                id={product.id}
                className="scroll-mt-24"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="relative overflow-hidden h-full p-6 md:p-8 bg-gradient-to-br from-primex-black to-primex-dark border-primex-gray-800 hover:border-primex-green/60 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primex-green/10 transition-all duration-500">
                  <Icon
                    size={180}
                    strokeWidth={1}
                    className="absolute -bottom-8 -right-8 text-primex-green/[0.04] pointer-events-none"
                  />
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="w-14 h-14 rounded-2xl bg-primex-green/10 flex items-center justify-center mb-5">
                      <Icon size={28} className="text-primex-green" />
                    </div>
                    <p className="text-primex-green text-sm font-medium mb-1">
                      {product.audience}
                    </p>
                    <h3 className="font-display text-2xl md:text-3xl font-bold text-primex-white mb-3">
                      {product.title}
                    </h3>
                    <p className="text-primex-gray-300 leading-relaxed mb-5">
                      {product.description}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {product.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm text-primex-gray-300">
                          <Check className="w-4 h-4 text-primex-green shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    {product.price && (
                      <p className="text-primex-white font-semibold mb-5">
                        {product.price}
                      </p>
                    )}
                    <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3">
                      <Link
                        href={product.ctaHref}
                        {...(product.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="inline-flex items-center gap-2 text-primex-green font-medium hover:gap-3 transition-all"
                      >
                        {product.ctaLabel}
                        <ArrowRight size={16} />
                      </Link>
                      {product.secondaryCtaHref && product.secondaryCtaLabel && (
                        <a
                          href={product.secondaryCtaHref}
                          className="inline-flex items-center gap-2 rounded-full border border-primex-green/50 px-4 py-2 text-sm font-semibold text-primex-green hover:bg-primex-green/10 transition-colors"
                        >
                          <Download size={16} />
                          {product.secondaryCtaLabel}
                        </a>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
