import { cases } from "@/data/cases"
import { CaseCard } from "./CaseCard"

export function CaseGallery() {
  return (
    <section className="bg-primex-white">
      <div className="mx-auto max-w-[1200px] px-6 pb-16 md:pb-28">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primex-green-text">Produtos e projetos</p>
        <h2 className="mt-4 max-w-2xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
          Desenhamos, construímos e <span className="text-primex-green-text">colocamos no ar.</span>
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {cases.map((caseItem) => (
            <CaseCard key={caseItem.id} caseItem={caseItem} />
          ))}
        </div>
      </div>
    </section>
  )
}
