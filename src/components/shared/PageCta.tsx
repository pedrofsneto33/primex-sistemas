import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function PageCta({
  title,
  description,
  href = "/contato",
  label = "Fale Conosco",
}: {
  title: string
  description: string
  href?: string
  label?: string
}) {
  return (
    <section className="bg-primex-white text-primex-ink">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-28">
        <div className="rounded-[32px] bg-primex-black px-8 py-14 text-primex-white md:px-16 md:py-20">
          <h2 className="max-w-2xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
            {title}
          </h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-primex-gray-300">{description}</p>
          <Link
            href={href}
            className="mt-10 inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-primex-green px-8 text-base font-bold text-primex-black transition-colors hover:bg-primex-green-hover"
          >
            {label}
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
