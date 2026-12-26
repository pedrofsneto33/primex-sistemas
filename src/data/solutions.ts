import type { Solution } from "@/types"
import { products } from "@/data/products"
import { whatsappLink } from "@/data/site"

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
    title: "Websites sob medida, sem modelo pronto",
    description:
      "Desenvolvemos websites com a mais alta tecnologia — rápidos no celular, design sob medida para a sua marca e caminho direto para o seu WhatsApp. Não é só prompt: é código escrito, revisado e testado antes de ir ao ar. Sem promessa de ranking nem de venda: site bem feito facilita encontrar, entender e chamar.",
    category: "web",
    features: [
      "Design sob medida, sem modelo pronto",
      "Feito para o celular primeiro",
      "Botão de WhatsApp com mensagem pronta",
      "Serviços, fotos e processo claros",
      "Base técnica para o Google entender a página",
      "Código revisado e testado antes de publicar",
    ],
    icon: "Globe",
    slug: "desenvolvimento-web",
    ctaLabel: "Quero um website assim",
    ctaHref: whatsappLink("Olá! Quero um website sob medida da PrimeX."),
    external: true,
    secondaryCtaLabel: "Ver exemplo real: Decore Cortinas",
    secondaryCtaHref: "https://decorecortinas.primexsistemas.com",
  },
  {
    id: "solutions-mobile",
    title: "Sistema no celular, sem loja de aplicativo",
    description:
      "Sistema que abre no navegador do celular e instala como aplicativo, no Android e no iPhone. Sem custo de loja e sem esperar aprovação para atualizar.",
    category: "mobile",
    features: [
      "Instala pela tela inicial, no Android e no iPhone",
      "Funciona no celular e no computador",
      "Telas pensadas para usar com uma mão",
      "Dados sincronizados entre os aparelhos",
      "Atualiza sozinho, sem passar por loja",
      "Um só sistema para toda a equipe",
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
      "Gestão da operação num lugar só",
      "Cadastro e histórico de clientes",
      "Controle de estoque e inventário",
      "Gestão financeira e contábil",
      "Automação de fluxos de trabalho",
      "Relatórios do que entrou e do que falta receber",
    ],
    icon: "Settings",
    slug: "sistemas-sob-medida",
  },
  {
    id: "solutions-ia",
    title: "Automação do trabalho repetitivo",
    description:
      "Fila do dia, lembrete de vencimento, mensagem pronta e relatório automático. O sistema prepara a mensagem; você confere e envia — e, se quiser envio automático, implementamos pela API oficial da Meta, à parte.",
    category: "ia",
    features: [
      "Lembretes de vencimento e de horário",
      "Mensagens prontas para o WhatsApp",
      "Fila do que fazer no dia",
      "Relatórios gerados automaticamente",
      "Importação de planilhas e arquivos",
      "IA onde ela economiza trabalho de verdade",
    ],
    icon: "Brain",
    slug: "ia-automacoes",
  },
]

export function getSolutionBySlug(slug: string): Solution | undefined {
  return solutions.find((s) => s.slug === slug)
}
