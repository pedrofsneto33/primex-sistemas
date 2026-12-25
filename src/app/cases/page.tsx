import type { Metadata } from "next"
import { CaseGallery } from "@/components/cases/CaseGallery"
import { PageHero } from "@/components/shared/PageHero"
import { PageCta } from "@/components/shared/PageCta"

export const metadata: Metadata = {
  title: "Projetos — Primex Sistemas",
  description: "Conheça os sistemas que a Primex Sistemas desenvolveu: IA, automação, gestão e web.",
}

export default function CasesPage() {
  return (
    <div className="bg-primex-white text-primex-ink">
      <PageHero
        eyebrow="Projetos"
        title={<>Sistemas reais, <span className="text-primex-green-text">no ar.</span></>}
        description="Sistemas reais, construídos para resolver problemas reais. Veja o que já saiu do papel."
      />
      <CaseGallery />
      <PageCta
        title="Quer tirar o seu projeto do papel?"
        description="Conte sua ideia e a gente desenha a solução juntos."
        label="Iniciar Projeto"
      />
    </div>
  )
}
