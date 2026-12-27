"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Logo } from "@/components/shared/Logo"
import { LanguageSelector } from "@/components/shared/I18n"

const navLinks = [
  { href: "/#produtos", label: "Produtos" },
  { href: "/solucoes", label: "Soluções" },
  { href: "/sobre", label: "Sobre" },
  { href: "/cases", label: "Projetos" },
  { href: "/blog", label: "Blog" },
  { href: "/contato", label: "Contato" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-primex-line bg-primex-white/95 backdrop-blur">
      <nav aria-label="Principal" className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-1 px-3 min-[360px]:gap-2 min-[360px]:px-4 md:px-6">
        <Logo size={32} dark />
        <ul className="hidden items-center gap-5 xl:gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="inline-flex min-h-12 items-center text-[15px] font-medium text-primex-ink transition-colors hover:text-primex-green-text"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSelector />
          <Link
            href="/contato"
            className="inline-flex min-h-12 items-center rounded-full bg-primex-green px-6 text-[15px] font-bold text-primex-black transition-colors hover:bg-primex-green-hover"
          >
            Fale Conosco
          </Link>
        </div>
        <div className="flex shrink-0 items-center gap-0 lg:hidden">
          <LanguageSelector />
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="-mr-1 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-primex-ink min-[360px]:-mr-2 min-[360px]:min-h-12 min-[360px]:min-w-12"
            aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
      {/* Altura explícita: o backdrop-blur do header vira containing block do fixed e inset-0 zerava a altura do menu. */}
      {isOpen && (
        <div className="fixed inset-x-0 top-16 h-[calc(100dvh-4rem)] overflow-y-auto bg-primex-white lg:hidden">
          <ul className="mx-auto flex max-w-[1200px] flex-col px-6 py-6">
            {navLinks.map((link) => (
              <li key={link.href} className="border-b border-primex-line">
                <Link
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex min-h-14 items-center font-display text-2xl font-bold tracking-tight text-primex-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-8">
              <Link
                href="/contato"
                onClick={() => setIsOpen(false)}
                className="flex min-h-[52px] items-center justify-center rounded-full bg-primex-green px-8 text-base font-bold text-primex-black"
              >
                Fale Conosco
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
