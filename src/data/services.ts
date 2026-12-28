import type { Service } from "@/types"

export const services: Service[] = [
  {
    id: "web",
    title: "Sites e presença digital",
    description:
      "Sites institucionais, páginas profissionais e presença no Google para o cliente encontrar sua empresa, entender o que você vende e chamar no WhatsApp.",
    icon: "Globe",
    slug: "desenvolvimento-web",
  },
  {
    id: "mobile",
    title: "Sistemas no celular",
    description:
      "Aplicativos e sistemas instaláveis no Android e no iPhone, rápidos no celular e no computador, sem depender de loja de aplicativo.",
    icon: "Smartphone",
    slug: "apps-mobile",
  },
  {
    id: "sistemas",
    title: "Produtos e sistemas sob medida",
    description:
      "Dez produtos próprios — com o PrimeX Sentinela, antifraude Pix explicável, em demonstração com dados fictícios — e desenvolvimento sob medida para cobrança, agenda, vendas, atendimento, financeiro e operação.",
    icon: "Settings",
    slug: "sistemas-sob-medida",
  },
  {
    id: "ia",
    title: "Automação e integrações",
    description:
      "Filas de trabalho, lembretes, mensagens prontas, relatórios e integrações que reduzem tarefa repetitiva sem tirar o controle da sua equipe.",
    icon: "Brain",
    slug: "ia-automacoes",
  },
]

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug)
}
