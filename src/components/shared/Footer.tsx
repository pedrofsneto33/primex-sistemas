"use client"

import Link from "next/link"
import { Camera, Mail, Phone } from "lucide-react"
import { Logo } from "@/components/shared/Logo"

const navItems = {
  navegacao: [
    { href: "/#produtos", label: "Produtos" },
    { href: "/solucoes", label: "Soluções" },
    { href: "/sobre", label: "Sobre" },
    { href: "/cases", label: "Cases" },
    { href: "/blog", label: "Blog" },
    { href: "/contato", label: "Contato" },
  ],
  produtos: [
    { href: "https://credores.primexsistemas.com", label: "PrimeX Credores", external: true },
    { href: "https://eternityos.primexsistemas.com/landing", label: "EternityOS", external: true },
    { href: "/solucoes#presenca-local", label: "Presença Local PrimeX", external: false },
    { href: "/solucoes#crm-prospeccao", label: "CRM e Automação de Prospecção", external: false },
  ],
}

const socialLinks = [
  { href: "https://instagram.com/primexsistemas", icon: Camera, label: "Instagram" },
]

const contactInfo = [
  { icon: Mail, label: "pedrofsneto33@gmail.com" },
  { icon: Phone, label: "+55 (86) 98811-7925" },
]

export function Footer() {
  return (
    <footer className="bg-primex-dark border-t border-primex-gray-800">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div className="space-y-4">
            <Logo size={40} />
            <p className="text-primex-gray-300 text-sm leading-relaxed mt-2">
              <span className="text-primex-green font-semibold">Soluções Inteligentes</span>{" "}
              para transformar seu negócio. Atuação em âmbito nacional.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="font-display text-sm font-semibold text-primex-white uppercase tracking-wider mb-4">Navegação</h3>
            <ul className="space-y-2">
              {navItems.navegacao.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-primex-gray-300 hover:text-primex-green transition-colors text-sm">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            <h3 className="font-display text-sm font-semibold text-primex-white uppercase tracking-wider mb-4">Produtos</h3>
            <ul className="space-y-2">
              {navItems.produtos.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="text-primex-gray-300 hover:text-primex-green transition-colors text-sm">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="font-display text-sm font-semibold text-primex-white uppercase tracking-wider mb-4">Contato</h3>
            <ul className="space-y-3">
              {contactInfo.map((item) => (
                <li key={item.label} className="flex items-start gap-3 text-sm">
                  <item.icon className="text-primex-green shrink-0 mt-0.5" size={16} />
                  <span className="text-primex-gray-300">{item.label}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-primex-gray-800">
              <p className="text-primex-gray-300 text-xs mb-3 uppercase tracking-wider">Redes Sociais</p>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}
                    className="p-2 rounded-lg bg-primex-gray-900 text-primex-gray-300 hover:text-primex-green hover:bg-primex-gray-800 transition-colors">
                    <social.icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-primex-gray-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-xs text-primex-gray-300 mb-3">
            <Link href="/privacidade" className="hover:text-primex-green transition-colors">Política de Privacidade</Link>
            <span className="text-primex-gray-700">•</span>
            <Link href="/termos" className="hover:text-primex-green transition-colors">Termos de Uso</Link>
            <span className="text-primex-gray-700">•</span>
            <button type="button" onClick={() => { localStorage.removeItem("primex-cookie-consent"); window.location.reload() }}
              className="hover:text-primex-green transition-colors">Preferências de Cookies</button>
          </div>
          <div className="text-center sm:text-left space-y-1">
            <p className="text-primex-gray-300 text-xs">© {new Date().getFullYear()} Primex Sistemas Ltda. Todos os direitos reservados.</p>
            <p className="text-primex-gray-300 text-xs">CNPJ: 55.536.885/0001-30</p>
          </div>
          <p className="text-primex-gray-300 text-xs">
            Desenvolvido com ❤️ por{" "}
            <Link href="/" className="text-primex-green underline underline-offset-2 hover:text-primex-green-light">Primex Sistemas</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
