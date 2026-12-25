import { Plus } from "lucide-react"
import { faqItems } from "@/data/faq"

export default function FaqSection() {
  return (
    <section className="bg-primex-surface text-primex-ink">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primex-green-text">Perguntas frequentes</p>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
              Antes de contratar<span className="text-primex-green-text">.</span>
            </h2>
            <p className="mt-5 max-w-md text-[17px] leading-relaxed text-primex-gray-700">
              Preço, prazo e suporte — direto, sem letra miúda.
            </p>
          </div>

          <div className="divide-y divide-primex-line rounded-[28px] border border-primex-line bg-primex-white px-6 md:px-8">
            {faqItems.map((item) => (
              <details key={item.id} className="px-faq group">
                <summary className="flex min-h-[64px] items-center justify-between gap-4 py-4 text-left font-display text-[17px] font-bold tracking-tight md:text-lg">
                  {item.question}
                  <span className="px-faq-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primex-green-soft text-primex-green-text">
                    <Plus size={18} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 text-[16px] leading-relaxed text-primex-gray-700">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
