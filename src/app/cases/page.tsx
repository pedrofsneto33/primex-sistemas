import type { Metadata } from "next"
import { CaseGallery } from "@/components/cases/CaseGallery"
import { PageHero } from "@/components/shared/PageHero"
import { PageCta } from "@/components/shared/PageCta"

export const metadata: Metadata = {
  title: "Projetos — Primex Sistemas",
  description: "Conheça websites e sistemas que a PrimeX Sistemas desenvolveu e colocou no ar, como o site da Decore Cortinas.",
}

export default function CasesPage() {
  return (
    <div className="bg-primex-white text-primex-ink">
      <PageHero
        eyebrow="Projetos"
        title={<>Projetos reais, <span className="text-primex-green-text">no ar.</span></>}
        description="Websites e sistemas reais, construídos para resolver problemas reais. Veja o que já saiu do papel — e clique para ver funcionando."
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
