import type { Metadata } from "next"
import { SolutionGrid } from "@/components/solutions/SolutionGrid"
import { PageHero } from "@/components/shared/PageHero"
import { PageCta } from "@/components/shared/PageCta"

export const metadata: Metadata = {
  title: "Produtos e Soluções — Primex Sistemas",
  description: "PrimeX Credores, EternityOS, Presença Local PrimeX, CRM de prospecção e sistemas sob medida.",
}

export default function SolutionsPage() {
  return (
    <div className="bg-primex-white text-primex-ink">
      <PageHero
        eyebrow="Produtos e soluções"
        title={<>Prontos para usar. <span className="text-primex-green-text">Sob medida</span> quando precisar.</>}
        description="Sistemas prontos para cobrança, gestão funerária, presença local e agenda — e o CRM de prospecção em preparação, com lista de abertura. Além deles, desenvolvemos websites sob medida — como o da Decore Cortinas — e criamos sob medida o que a sua empresa pedir."
      />
      <SolutionGrid />
      <PageCta
        title="Não sabe qual encaixa no seu negócio?"
        description="Conte o seu setor e o problema. Se um produto pronto resolver, a gente indica. Se não resolver, criamos sob medida o que a sua empresa pedir."
      />
    </div>
  )
}
