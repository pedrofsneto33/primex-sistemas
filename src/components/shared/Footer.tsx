import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"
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
  { href: "https://sentinela.primexsistemas.com/", label: "PrimeX Sentinela", external: true },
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
  { href: "https://preco.primexsistemas.com", label: "PrimeX Preço Certo (grátis)", external: true },
]

export function Footer() {
  return (
    <footer className="border-t border-primex-line bg-primex-white text-primex-ink">
      <div className="mx-auto max-w-[1200px] px-5 pb-24 pt-8 md:px-6 md:py-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-6 md:gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr]">
          <div className="col-span-2 md:col-span-1">
            <Logo size={40} dark />
            <p className="mt-3 max-w-xs text-sm md:mt-5 md:line-clamp-none md:mt-5 md:text-[15px] leading-relaxed text-primex-gray-700">
              Atendimento remoto em toda a América do Sul, em português, espanhol e inglês. Empresa com CNPJ.
            </p>
          </div>
          <nav aria-label="Rodapé" className="col-span-2 md:col-span-1">
            <h3 className="text-sm font-bold uppercase tracking-wider">Navegação</h3>
            <ul className="mt-2 flex flex-wrap gap-x-5 md:mt-4 md:block">
              {navegacao.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex min-h-11 items-center text-sm md:min-h-11 md:text-[15px] text-primex-gray-700 transition-colors hover:text-primex-green-text">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-sm font-bold uppercase tracking-wider">Produtos</h3>
            <ul className="mt-2 grid grid-cols-2 gap-x-4 md:mt-4 md:block">
              {produtos.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex min-h-11 items-center text-sm md:min-h-11 md:text-[15px] text-primex-gray-700 transition-colors hover:text-primex-green-text"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-sm font-bold uppercase tracking-wider">Contato</h3>
            <ul className="mt-4 space-y-1">
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center gap-3 text-[15px] text-primex-gray-700 transition-colors hover:text-primex-green-text">
                  <Mail size={18} className="shrink-0 text-primex-green-text" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
              <li>
                <a href={`tel:${site.phoneTel}`} className="inline-flex min-h-11 items-center gap-3 text-[15px] text-primex-gray-700 transition-colors hover:text-primex-green-text">
                  <Phone size={18} className="shrink-0 text-primex-green-text" aria-hidden="true" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex min-h-11 items-center gap-3 text-[15px] text-primex-gray-700">
                <MapPin size={18} className="shrink-0 text-primex-green-text" aria-hidden="true" />
                América do Sul · atendimento remoto em português, espanhol e inglês
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-2 md:mt-14 md:gap-3 border-t border-primex-line pt-6 md:pt-8 text-sm text-primex-gray-700 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName} — CNPJ {site.cnpj}
          </p>
          <Link href="/privacidade" className="inline-flex min-h-11 items-center transition-colors hover:text-primex-green-text">
            Política de Privacidade
          </Link>
        </div>
      </div>
    </footer>
  )
}
