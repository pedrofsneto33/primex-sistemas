import type { Metadata } from "next"
import { Mail, Phone, MapPin, Building2 } from "lucide-react"
import { ContactForm } from "@/components/contato/ContactForm"
import { PageHero } from "@/components/shared/PageHero"
import { site } from "@/data/site"

export const metadata: Metadata = {
  title: "Contato — Primex Sistemas",
  description: "Entre em contato com a Primex Sistemas. Estamos prontos para ajudar.",
}

const contactInfo = [
  { icon: Mail, label: "E-mail", value: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: "Telefone / WhatsApp", value: site.phoneDisplay, href: `tel:${site.phoneTel}` },
  { icon: MapPin, label: "Atendimento", value: "Remoto, para toda a América do Sul" },
  { icon: Building2, label: "Empresa", value: `${site.legalName} · CNPJ ${site.cnpj}` },
]

export default function ContactPage() {
  return (
    <div className="bg-primex-white text-primex-ink">
      <PageHero
        eyebrow="Fale conosco"
        title={<>Vamos <span className="text-primex-green-text">conversar</span></>}
        description="Quer conhecer um produto Primex ou tem um projeto em mente? Conte o que você precisa e eu respondo pessoalmente."
      />
      <section className="bg-primex-white">
        <div className="mx-auto max-w-[1200px] px-6 pb-16 md:pb-28">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
            <div className="lg:col-span-2"><ContactForm /></div>
            <div className="space-y-6">
              <div className="rounded-[28px] border border-primex-line bg-primex-surface p-8">
                <h2 className="font-display text-2xl font-extrabold tracking-tight">Informações de contato</h2>
                <ul className="mt-6 space-y-5">
                  {contactInfo.map((item) => {
                    const Icon = item.icon
                    const content = (
                      <>
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primex-green-soft">
                          <Icon size={22} strokeWidth={2} className="text-primex-green-text" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-bold uppercase tracking-wider text-primex-gray-700">{item.label}</span>
                          <span className="mt-1 block break-words text-[15px] font-semibold">{item.value}</span>
                        </span>
                      </>
                    )
                    return (
                      <li key={item.label}>
                        {item.href ? (
                          <a href={item.href} className="flex min-h-12 items-center gap-4 transition-colors hover:text-primex-green-text">{content}</a>
                        ) : (
                          <div className="flex min-h-12 items-center gap-4">{content}</div>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>
              <div className="rounded-[28px] bg-primex-black p-8 text-primex-white">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primex-gray-900">
                  <MapPin size={24} strokeWidth={2} className="text-primex-green" aria-hidden="true" />
                </span>
                <h2 className="mt-6 font-display text-2xl font-extrabold tracking-tight">Toda a América do Sul</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-primex-gray-300">Atendimento remoto em português, espanhol e inglês, onde o seu negócio estiver.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
