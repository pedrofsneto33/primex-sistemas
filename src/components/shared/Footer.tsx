import Link from "next/link"
import { Code2, Mail, Phone, MapPin } from "lucide-react"
import { Logo } from "@/components/shared/Logo"
import { site } from "@/data/site"

const navegacao = [
  { href: "/#produtos", label: "Produtos" },
  { href: "/solucoes", label: "Soluções" },
  { href: "/sobre", label: "Sobre" },
  { href: "/cases", label: "Projetos" },
  { href: "/blog", label: "Blog" },
  { href: "/contato", label: "Contato" },
]

const produtos = [
  { href: "https://credores.primexsistemas.com", label: "PrimeX Credores", external: true },
  { href: "https://eternityos.primexsistemas.com/landing", label: "EternityOS", external: true },
  { href: "/solucoes#presenca-local", label: "Presença Local PrimeX", external: false },
  { href: "/solucoes#crm-prospeccao", label: "CRM e Automação de Prospecção", external: false },
  { href: "/solucoes#atendimento-whatsapp", label: "PrimeX Atendimento WhatsApp", external: false },
  { href: "/solucoes#agenda-online", label: "Agenda Online com Lembrete", external: false },
  { href: "https://ata.primexsistemas.com/app", label: "PrimeX Ata", external: true },
  { href: "https://ata.primexsistemas.com/PrimeX-Ata.apk", label: "Baixar PrimeX Ata (Android)", external: true },
  { href: "https://barbearia.primexsistemas.com", label: "Cadeira Cheia (barbearia)", external: true },
  { href: "https://fiscal.primexsistemas.com", label: "PrimeX Fiscal", external: true },
]

const contactInfo = [
  { icon: Mail, label: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: site.phoneDisplay, href: `tel:${site.phoneTel}` },
  { icon: MapPin, label: "Atendimento em todo o Brasil" },
]

export function Footer() {
  return (
    <footer className="bg-primex-dark border-t border-primex-gray-800">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div className="space-y-4">
            <Logo size={40} />
            <p className="text-primex-gray-300 text-sm leading-relaxed mt-2">
              <span className="text-primex-green font-semibold">Empresa de Teresina</span>, com CNPJ e 10 anos no mercado de tecnologia.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="font-display text-sm font-semibold text-primex-white uppercase tracking-wider mb-4">Navegação</h3>
            <ul className="space-y-2">
              {navegacao.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-primex-gray-300 hover:text-primex-green transition-colors text-sm">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            <h3 className="font-display text-sm font-semibold text-primex-white uppercase tracking-wider mb-4">Produtos</h3>
            <ul className="space-y-2">
              {produtos.map((item) => (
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
                  {"href" in item && item.href ? (
                    <a href={item.href} className="text-primex-gray-300 hover:text-primex-green transition-colors">{item.label}</a>
                  ) : (
                    <span className="text-primex-gray-300">{item.label}</span>
                  )}
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-primex-gray-800">
              <p className="text-primex-gray-300 text-xs mb-3 uppercase tracking-wider">Redes Sociais</p>
              <div className="flex gap-3">
                <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                  className="p-2 rounded-lg bg-primex-gray-900 text-primex-gray-300 hover:text-primex-green hover:bg-primex-gray-800 transition-colors">
                  <Code2 size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-primex-gray-800 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-primex-gray-300 text-xs">
            © {new Date().getFullYear()} {site.legalName} — CNPJ {site.cnpj}. Todos os direitos reservados.
          </p>
          <p className="text-primex-gray-300 text-xs">
            <Link href="/privacidade" className="hover:text-primex-green hover:underline">Política de Privacidade</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
