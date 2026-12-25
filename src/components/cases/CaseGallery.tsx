"use client"
import { motion, AnimatePresence } from "motion/react"
import { cases } from "@/data/cases"
import { CaseCard } from "./CaseCard"

export function CaseGallery() {
  return (
    <section className="py-20 bg-primex-black">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primex-white mb-4">PRODUTOS E PROJETOS</h2>
          <p className="text-primex-gray-300">Sistemas que desenhamos, construímos e colocamos no ar.</p>
        </div>
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {cases.map((caseItem, index) => (
              <motion.div key={caseItem.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3 }}>
                <CaseCard caseItem={caseItem} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
