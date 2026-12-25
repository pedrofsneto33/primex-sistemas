"use client"

import { motion } from "motion/react"
import Link from "next/link"
import { ArrowRight, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { whatsappLink } from "@/data/site"

export default function CtaSection() {
  return (
    <section className="py-24 md:py-32 px-6 bg-primex-offwhite relative overflow-hidden">
      {/* Glow verde central */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-primex-green/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-[2.5rem] bg-primex-green p-10 md:p-20 text-center overflow-hidden"
        >
          {/* Detalhe decorativo */}
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primex-green/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primex-green/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="inline-block px-4 py-1.5 mb-6 rounded-full border border-primex-black/30 bg-primex-black/10 text-primex-black text-sm font-medium"
            >
              Fala com a gente
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-display text-[11vw] sm:text-6xl lg:text-[5rem] font-bold text-primex-black mb-6 leading-[1.02] tracking-tight"
            >
              Quer sair do caderno
              <br />
              e da planilha?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-primex-black/80 text-lg md:text-xl max-w-2xl mx-auto mb-10"
            >
              Chama no WhatsApp e conta como você cobra, vende ou atende hoje. A gente responde com o produto certo para o seu caso — ou diz, com franqueza, se não é para você.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                asChild
                size="lg"
                className="bg-primex-black hover:bg-primex-gray-900 text-primex-white font-semibold h-14 px-8 text-base rounded-full"
              >
                <Link href="/contato">
                  Pedir diagnóstico
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-primex-black/40 text-primex-black hover:bg-primex-black/10 h-14 px-8 text-base rounded-full"
              >
                <a
                  href={whatsappLink("Olá! Vim pelo site da Primex Sistemas.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 w-5 h-5" />
                  Falar no WhatsApp
                </a>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
