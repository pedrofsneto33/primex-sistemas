"use client"

import { useEffect, useRef, useState } from "react"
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

const MOBILE_MENU_ID = "menu-mobile"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  // Menu aberto é modal na prática (tela cheia): Escape fecha devolvendo o
  // foco ao botão, Tab fica contido no header e o resto da página fica
  // inert (sem clique, sem foco, fora da árvore de acessibilidade).
  useEffect(() => {
    if (!isOpen) return
    const header = headerRef.current
    if (!header) return

    const inerted: { el: HTMLElement; wasInert: boolean }[] = []
    let node: HTMLElement = header
    while (node.parentElement && node !== document.body) {
      for (const sibling of Array.from(node.parentElement.children)) {
        if (sibling !== node && sibling instanceof HTMLElement) {
          inerted.push({ el: sibling, wasInert: sibling.inert })
          sibling.inert = true
        }
      }
      node = node.parentElement
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        setIsOpen(false)
        toggleRef.current?.focus()
        return
      }
      if (event.key !== "Tab") return
      const focusable = Array.from(
        header.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden")
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement
      if (event.shiftKey && (active === first || !header.contains(active))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (active === last || !header.contains(active))) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener("keydown", onKeyDown, true)

    // Girar/redimensionar para desktop com o menu aberto não pode deixar a
    // página travada (painel some no lg, mas overflow/inert ficariam).
    const desktop = window.matchMedia("(min-width: 1024px)")
    const onDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setIsOpen(false)
    }
    desktop.addEventListener("change", onDesktop)

    return () => {
      document.removeEventListener("keydown", onKeyDown, true)
      desktop.removeEventListener("change", onDesktop)
      for (const { el, wasInert } of inerted) el.inert = wasInert
    }
  }, [isOpen])

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 border-b border-primex-line bg-primex-white/95 backdrop-blur">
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
            ref={toggleRef}
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="-mr-1 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-primex-ink min-[360px]:-mr-2 min-[360px]:min-h-12 min-[360px]:min-w-12"
            aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isOpen}
            aria-controls={MOBILE_MENU_ID}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
      {/* Altura explícita: o backdrop-blur do header vira containing block do fixed e inset-0 zerava a altura do menu. */}
      {isOpen && (
        <div id={MOBILE_MENU_ID} className="fixed inset-x-0 top-16 h-[calc(100dvh-4rem)] overflow-y-auto bg-primex-white lg:hidden">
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
