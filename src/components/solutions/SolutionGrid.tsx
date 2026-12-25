"use client"
import { useState } from "react"
import { solutions } from "@/data/solutions"
import { SolutionCard } from "./SolutionCard"

const filters = [
  { id: "all", label: "Todos" },
  { id: "produtos", label: "Produtos Primex" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
  { id: "sistemas", label: "Sistemas" },
  { id: "ia", label: "IA & Automação" },
]

export function SolutionGrid() {
  const [activeFilter, setActiveFilter] = useState<string>("all")
  const filtered = activeFilter === "all" ? solutions : solutions.filter((s) => s.category === activeFilter)
  return (
    <section className="bg-primex-white">
      <div className="mx-auto max-w-[1200px] px-6 pb-16 md:pb-28">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primex-green-text">Catálogo</p>
        <h2 className="mt-4 max-w-2xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
          Escolha pelo problema, <span className="text-primex-green-text">não pelo nome.</span>
        </h2>
        <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-primex-gray-700">
          Produtos prontos para usar e sistemas sob medida para a rotina da sua empresa.
        </p>

        <div className="mt-10 flex flex-wrap gap-3" role="group" aria-label="Filtrar soluções">
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              aria-pressed={activeFilter === filter.id}
              className={`inline-flex min-h-12 items-center rounded-full px-6 text-sm font-bold transition-colors ${
                activeFilter === filter.id
                  ? "bg-primex-green text-primex-black"
                  : "border border-primex-line bg-primex-white text-primex-ink hover:border-primex-green"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((solution) => (
            <SolutionCard key={solution.id} solution={solution} />
          ))}
        </div>
      </div>
    </section>
  )
}
