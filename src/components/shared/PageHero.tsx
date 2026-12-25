import type { ReactNode } from "react"

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: ReactNode
  description: string
}) {
  return (
    <section className="bg-primex-white text-primex-ink">
      <div className="mx-auto max-w-[1200px] px-6 pb-14 pt-32 md:pb-20 md:pt-40">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primex-green-text">{eyebrow}</p>
        <h1 className="mt-6 max-w-3xl font-display text-[40px] font-extrabold leading-[1.05] tracking-tight md:text-[56px]">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-primex-gray-700 md:text-lg">{description}</p>
      </div>
    </section>
  )
}
