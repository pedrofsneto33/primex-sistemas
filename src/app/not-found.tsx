import Link from "next/link"
import { ArrowRight } from "lucide-react"

const links = [
  { href: "/solucoes", label: "Soluções" },
  { href: "/sobre", label: "Sobre" },
  { href: "/cases", label: "Projetos" },
  { href: "/contato", label: "Contato" },
]

export default function NotFound() {
  return (
    <section className="bg-primex-white text-primex-ink">
      <div className="mx-auto max-w-[1200px] px-6 pb-16 pt-32 md:pb-28 md:pt-40">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primex-green-text">Erro 404</p>
        <h1 className="mt-6 font-display text-[96px] font-extrabold leading-none tracking-tight md:text-[160px]">
          40<span className="text-primex-green-text">4</span>
        </h1>
        <h2 className="mt-8 max-w-2xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight md:text-5xl">
          Essa página não existe.
        </h2>
        <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-primex-gray-700">
          Ela pode ter sido movida, removida ou você digitou o endereço errado.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link href="/" className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-primex-green px-8 text-base font-bold text-primex-black transition-colors hover:bg-primex-green-hover">
            Voltar para a home <ArrowRight size={20} aria-hidden="true" />
          </Link>
          <Link href="/contato" className="inline-flex min-h-[52px] items-center justify-center rounded-full border-2 border-primex-black bg-primex-white px-8 text-base font-bold text-primex-black transition-colors hover:bg-primex-surface">
            Fale Conosco
          </Link>
        </div>
        <nav aria-label="Páginas principais" className="mt-14 border-t border-primex-line pt-8">
          <p className="text-sm font-semibold text-primex-gray-700">Ou explore:</p>
          <ul className="mt-3 flex flex-wrap gap-x-8">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-11 items-center font-semibold text-primex-green-text underline decoration-primex-green decoration-2 underline-offset-4">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
