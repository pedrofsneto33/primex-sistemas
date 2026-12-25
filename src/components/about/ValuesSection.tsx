import { values } from "@/data/values"
import { Lightbulb, Shield, Award, Handshake, type LucideIcon } from "lucide-react"

const iconMap: Record<string, LucideIcon> = { Lightbulb, Shield, Award, Handshake }

export function ValuesSection() {
  return (
    <section className="bg-primex-surface">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-28">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primex-green-text">Nossos valores</p>
        <h2 className="mt-4 max-w-2xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
          Princípios que guiam <span className="text-primex-green-text">cada entrega.</span>
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((val) => {
            const IconComponent = iconMap[val.icon] || Lightbulb
            return (
              <article
                key={val.id}
                className="rounded-[28px] border border-primex-line bg-primex-white p-8 shadow-[0_1px_2px_rgb(10_10_10/0.04)] transition-colors hover:border-primex-green"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primex-green-soft">
                  <IconComponent size={24} strokeWidth={2} className="text-primex-green-text" aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-extrabold tracking-tight">{val.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-primex-gray-700">{val.description}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
