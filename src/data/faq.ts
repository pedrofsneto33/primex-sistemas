export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const faqItems: FaqItem[] = [
  {
    id: "1",
    question: "Quanto custa?",
    answer:
      "Os produtos prontos têm preço publicado nesta página: planos pagos a partir de R$ 49/mês, além de ferramentas com uso gratuito. Para sistema sob medida, fazemos um diagnóstico gratuito e apresentamos escopo, prazo e preço fechado por escrito antes de começar.",
  },
  {
    id: "2",
    question: "Qual é o prazo de entrega?",
    answer:
      "Nos produtos prontos com teste, você começa a usar no cadastro e testa grátis por 7 dias, sem cartão. Sistema sob medida tem prazo definido na proposta, junto com o preço, antes de qualquer compromisso.",
  },
  {
    id: "3",
    question: "Vocês oferecem suporte após a entrega?",
    answer:
      "Sim. O suporte é pelo WhatsApp, de segunda a sexta à tarde, com a mesma equipe que fez o sistema. Nos produtos prontos, suporte e atualizações estão incluídos no plano.",
  },
  {
    id: "4",
    question: "Como funciona o processo de trabalho?",
    answer:
      "Em três passos: conversa para entender a sua rotina, proposta com preço fechado e entrega com treinamento de uso. Você aprova cada etapa antes da seguinte começar.",
  },
  {
    id: "5",
    question: "Preciso instalar alguma coisa?",
    answer:
      "Não. Os sistemas abrem no navegador do celular e do computador e podem ser instalados na tela inicial como aplicativo, no Android e no iPhone, sem loja de aplicativo.",
  },
  {
    id: "7",
    question: "Como é a segurança do acesso aos sistemas?",
    answer:
      "O login é global, com proteção reforçada e limite de tentativas. A recuperação de senha é por e-mail ou código, e trocar a senha encerra as sessões antigas.",
  },
  {
    id: "8",
    question: "O CRM já está aberto para contratação?",
    answer:
      "Ainda não. Hoje o CRM roda internamente na PrimeX e a versão multi-empresa está em preparação. O preço previsto é R$ 49/mês para até 3 usuários, com usuário adicional de R$ 19/mês e sem taxa de implantação. Quem quiser ser avisado na abertura pode entrar na lista pelo contato.",
  },
  {
    id: "9",
    question: "O lembrete pelo WhatsApp é automático?",
    answer:
      "A mensagem já vem escrita: abre no seu WhatsApp, você confere e envia, sem digitar nada. Quer que ela saia sozinha? Implementamos o envio automático pela API oficial da Meta, com implementação e custos de uso à parte — sem robô não oficial, respeitadas as políticas da Meta.",
  },
  {
    id: "6",
    question: "Vocês atendem empresas de toda a América do Sul?",
    answer:
      "Sim. Atendemos empresas em toda a América do Sul de forma remota, em português, espanhol e inglês, com conversa e suporte pelo WhatsApp e e-mail.",
  },
]
