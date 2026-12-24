import type { Case } from "@/types"

/**
 * Projetos desenvolvidos pela Primex Sistemas.
 * Só entram aqui projetos reais. Sem métricas inventadas.
 */
export const cases: Case[] = [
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
      "Funil de prospecção com fila do dia, follow-up de quem respondeu, no seu controle, e classificação da melhor oferta para cada perfil de negócio.",
    category: "produtos",
    slug: "crm-prospeccao",
  },
  {
    id: "agente-sniper",
    title: "Agente Sniper",
    tag: "Projeto próprio",
    description:
      "Sistema de inteligência competitiva multi-nicho que coleta dados de mercado e gera relatórios automatizados.",
    category: "ia",
    technologies: ["Python"],
    slug: "agente-sniper",
  },
  {
    id: "recuperajogo",
    title: "RecuperaJogo",
    tag: "Projeto próprio",
    description:
      "Plataforma que automatiza a geração de documentos jurídicos para consumidores prejudicados por plataformas de apostas.",
    category: "web",
    url: "https://recuperajogo.vercel.app",
    slug: "recuperajogo",
  },
]

export function getCaseBySlug(slug: string): Case | undefined {
  return cases.find((c) => c.slug === slug)
}

export function getCasesByCategory(category: string): Case[] {
  if (category === "all") return cases
  return cases.filter((c) => c.category === category)
}
