"use client"

import { motion } from "motion/react"
import { Globe, Smartphone, Settings, Brain, LucideIcon, ArrowRight } from "lucide-react"
import Link from "next/link"
import { services } from "@/data/services"

const iconMap: Record<string, LucideIcon> = { Globe, Smartphone, Settings, Brain }

export default function ServicesSection() {
  return (
    <section id="servicos" className="scroll-mt-16 bg-primex-offwhite px-6 py-20 text-primex-ink md:py-28">
      <div className="mx-auto max-w-7xl">
        <p className="mb-6 text-[11px] font-bold uppercase tracking-[0.25em] text-primex-green-text">O que fazemos</p>
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
        >
          Do produto pronto ao sistema <span className="text-primex-green">sob medida.</span>
        </motion.h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] ?? Globe
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <Link href={`/solucoes#${service.slug}`} className="group block h-full rounded-3xl bg-primex-white p-8 shadow-sm ring-1 ring-primex-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:p-10">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primex-green/15">
                    <Icon size={28} className="text-primex-green" />
                  </div>
                  <h3 className="font-display text-2xl font-bold tracking-tight md:text-3xl">{service.title}</h3>
                  <p className="mt-3 leading-relaxed text-primex-gray-700">{service.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold text-primex-green-text">
                    Ver como funciona <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
