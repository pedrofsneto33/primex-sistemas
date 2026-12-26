import type { Case } from "@/types"
import { decoreHeroImage } from "@/data/decore-photo"

/**
 * Projetos desenvolvidos pela Primex Sistemas.
 * Só entram aqui projetos reais. Sem métricas inventadas.
 */
export const cases: Case[] = [
  {
    id: "decore-cortinas",
    title: "Decore Cortinas",
    tag: "Exemplo real · Website sob medida",
    description:
      "Site real, no ar, feito sob medida para um ateliê de cortinas: ambientes, tecidos e o processo de trabalho apresentados com clareza — e um montador de pedido que abre o WhatsApp da loja com a mensagem pronta, para o cliente só conferir e enviar.",
    category: "web",
    image: decoreHeroImage,
    imageAlt: "Página inicial do site da Decore Cortinas, com ambiente de sala e cortinas sob medida",
    url: "https://decorecortinas.primexsistemas.com",
    ctaLabel: "Ver o site da Decore",
    slug: "decore-cortinas",
  },
  {
    id: "primex-credores",
    title: "PrimeX Credores",
    tag: "Produto próprio",
    description:
      "Sistema de controle de empréstimos e cobrança pelo WhatsApp: clientes, juros, parcelas, vencimentos, Pix copia-e-cola e comprovantes.",
    category: "produtos",
    url: "https://credores.primexsistemas.com",
    slug: "primex-credores",
  },
  {
    id: "eternityos",
    title: "EternityOS",
    tag: "Produto próprio",
    description:
      "Sistema de gestão para funerárias e planos assistenciais: associados, contratos, cobrança, inadimplência e ordens de serviço.",
    category: "produtos",
    url: "https://eternityos.primexsistemas.com/landing",
    slug: "eternityos",
  },
  {
    id: "presenca-local",
    title: "Presença Local PrimeX",
    tag: "Produto próprio",
    description:
      "Perfil no Google organizado e página profissional com botão de WhatsApp para negócios locais serem encontrados e chamados.",
    category: "produtos",
    slug: "presenca-local",
  },
  {
    id: "crm-prospeccao",
    title: "CRM e Automação de Prospecção",
    tag: "Produto próprio",
    description:
      "Funil de prospecção com fila do dia, follow-up de quem respondeu, no seu controle, e classificação da melhor oferta para cada perfil de negócio. Hoje roda internamente na PrimeX; a versão multi-empresa está em preparação e a contratação ainda não está aberta.",
    category: "produtos",
    slug: "crm-prospeccao",
  },
]

export function getCaseBySlug(slug: string): Case | undefined {
  return cases.find((c) => c.slug === slug)
}

export function getCasesByCategory(category: string): Case[] {
  if (category === "all") return cases
  return cases.filter((c) => c.category === category)
}
