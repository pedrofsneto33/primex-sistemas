import { Globe, Smartphone, Settings, Brain, Package, ArrowUpRight, type LucideIcon } from "lucide-react"
import type { Case } from "@/types"

const categoryIconMap: Record<string, LucideIcon> = { produtos: Package, web: Globe, mobile: Smartphone, sistemas: Settings, ia: Brain }
const categoryLabelMap: Record<string, string> = { produtos: "Produto Primex", web: "Web", mobile: "Mobile", sistemas: "Sistemas", ia: "IA & Automação" }

export function CaseCard({ caseItem }: { caseItem: Case }) {
  const IconComponent = categoryIconMap[caseItem.category] || Globe
  return (
    <article className="flex flex-col rounded-[28px] border border-primex-line bg-primex-white p-8 shadow-[0_1px_2px_rgb(10_10_10/0.04)] transition-colors hover:border-primex-green">
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primex-green-soft">
          <IconComponent size={24} strokeWidth={2} className="text-primex-green-text" aria-hidden="true" />
        </span>
        <span className="rounded-full bg-primex-green-soft px-3 py-1.5 text-xs font-bold text-primex-green-text">
          {categoryLabelMap[caseItem.category] || caseItem.category}
        </span>
      </div>
      <p className="mt-6 text-sm font-semibold text-primex-green-text">{caseItem.tag}</p>
      <h3 className="mt-2 font-display text-[28px] font-extrabold leading-tight tracking-tight">{caseItem.title}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-primex-gray-700">{caseItem.description}</p>
      {caseItem.technologies && caseItem.technologies.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-2">
          {caseItem.technologies.map((tech) => (
            <li key={tech} className="rounded-full bg-primex-surface px-3 py-1.5 text-xs font-semibold text-primex-gray-700">{tech}</li>
          ))}
        </ul>
      )}
      {caseItem.url && (
        <div className="mt-auto pt-8">
          <a
            href={caseItem.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-primex-green px-6 text-sm font-bold text-primex-black transition-colors hover:bg-primex-green-hover"
          >
            Ver produto <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      )}
    </article>
  )
}
