import type { Metadata } from "next"
import { ValuesSection } from "@/components/about/ValuesSection"
import { FounderSection } from "@/components/about/FounderSection"
import { PageHero } from "@/components/shared/PageHero"
import { PageCta } from "@/components/shared/PageCta"

export const metadata: Metadata = {
  title: "Sobre — Primex Sistemas",
  description: "Conheça a Primex Sistemas, seus valores e quem está por trás dos projetos.",
}

export default function AboutPage() {
  return (
    <div className="bg-primex-white text-primex-ink">
      <PageHero
        eyebrow="Sobre nós"
        title={<>Tecnologia que resolve. <span className="text-primex-green-text">Parceria que dura.</span></>}
        description="Combinamos engenharia de software, dados e IA com foco total no resultado do seu negócio."
      />

      <section className="bg-primex-white">
        <div className="mx-auto max-w-[1200px] px-6 pb-16 md:pb-28">
          <div className="max-w-3xl space-y-5 text-[17px] leading-relaxed text-primex-gray-700">
            <h2 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-primex-ink md:text-5xl">
              O que a PrimeX faz
            </h2>
            <p>
              A Primex Sistemas desenvolve software sob medida, automações e soluções com inteligência
              artificial para quem precisa de tecnologia que funcione no dia a dia, sem complicação.
            </p>
            <p>
              Trabalhamos de perto com cada cliente: entendemos o processo, desenhamos a solução, entregamos
              e seguimos dando suporte. Só o que dá pra construir, testar e colocar no ar.
            </p>
          </div>
        </div>
      </section>

      <ValuesSection />
      <FounderSection />

      <PageCta
        title="Vamos construir juntos?"
        description="Entre em contato e descubra como podemos ajudar a sua empresa a alcançar o próximo nível."
      />
    </div>
  )
}
