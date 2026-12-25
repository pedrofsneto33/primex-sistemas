import type { Value } from "@/types"

export const values: Value[] = [
  {
    id: "innovacao",
    title: "Inovação",
    description:
      "Produto pronto quando resolve. Sob medida quando o pronto não cabe na rotina.",
    icon: "Lightbulb",
  },
  {
    id: "etica",
    title: "Ética",
    description:
      "Conduzimos nosso negócio com transparência, honestidade e responsabilidade em todas as nossas ações.",
    icon: "Shield",
  },
  {
    id: "qualidade",
    title: "Qualidade",
    description:
      "Testar antes de entregar, conferir no celular e no computador, e corrigir o que quebrar.",
    icon: "Award",
  },
  {
    id: "parceria",
    title: "Parceria",
    description:
      "Entender o processo do cliente antes de desenhar o sistema, e seguir dando suporte depois.",
    icon: "Handshake",
  },
]

export function getValueById(id: string): Value | undefined {
  return values.find((v) => v.id === id)
}