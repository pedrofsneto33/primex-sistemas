import type { Solution } from "@/types"
import { products } from "@/data/products"

/**
 * Soluções da Primex Sistemas: produtos próprios primeiro,
 * depois serviços sob medida. Preço só quando já decidido.
 */
const productSolutions: Solution[] = products.map((product) => ({
  id: `produto-${product.id}`,
  title: product.title,
  description: `${product.audience}. ${product.description}`,
  category: "produtos",
  features: product.features,
  icon: product.icon,
  slug: product.id,
  price: product.price,
  ctaLabel: product.ctaLabel,
  ctaHref: product.ctaHref,
  external: product.external,
  secondaryCtaLabel: product.secondaryCtaLabel,
  secondaryCtaHref: product.secondaryCtaHref,
}))

export const solutions: Solution[] = [
  ...productSolutions,
  {
    id: "solutions-web",
    title: "Sites e páginas que vendem",
    description:
      "Página profissional com botão de WhatsApp, serviços e preços claros. É o mesmo trabalho da Presença Local: o cliente encontra, entende e chama.",
    category: "web",
    features: [
      "Aplicações React/Next.js",
      "E-commerce e plataformas digitais",
      "Dashboards e painéis administrativos",
      "APIs RESTful e GraphQL",
      "Sites institucionais e landing pages",
      "PWA (Progressive Web Apps)",
    ],
    icon: "Globe",
    slug: "desenvolvimento-web",
  },
  {
    id: "solutions-mobile",
    title: "Sistema no celular, sem loja de aplicativo",
    description:
      "Sistema que abre no navegador do celular e instala como aplicativo, no Android e no iPhone. Sem custo de loja e sem esperar aprovação para atualizar.",
    category: "mobile",
    features: [
      "Apps nativos (Swift/Kotlin)",
      "React Native e Flutter",
      "Design de UX/UI mobile",
      "Integração com API backend",
      "Publicação nas lojas (App Store/Play Store)",
      "Apps com geolocalização e push notifications",
    ],
    icon: "Smartphone",
    slug: "apps-mobile",
  },
  {
    id: "solutions-sistemas",
    title: "Sistema sob medida para a sua operação",
    description:
      "Quando o produto pronto não resolve: controle de clientes, cobrança, estoque ou agenda do jeito que a sua empresa já trabalha — sem obrigar a equipe a mudar tudo.",
    category: "sistemas",
    features: [
      "ERP (Enterprise Resource Planning)",
      "CRM (Customer Relationship Management)",
      "Controle de estoque e inventário",
      "Gestão financeira e contábil",
      "Automação de fluxos de trabalho",
      "Relatórios e business intelligence",
    ],
    icon: "Settings",
    slug: "sistemas-sob-medida",
  },
  {
    id: "solutions-ia",
    title: "Automação do trabalho repetitivo",
    description:
      "Fila do dia, lembrete de vencimento, mensagem pronta e relatório automático. A automação prepara; quem envia e decide é você.",
    category: "ia",
    features: [
      "Chatbots e assistentes virtuais",
      "Processamento de linguagem natural (NLP)",
      "Automação de processos robótica (RPA)",
      "Análise preditiva e machine learning",
      "Reconhecimento de imagem e OCR",
      "Integração com IA generativa (LLMs)",
    ],
    icon: "Brain",
    slug: "ia-automacoes",
  },
]

export function getSolutionBySlug(slug: string): Solution | undefined {
  return solutions.find((s) => s.slug === slug)
}
