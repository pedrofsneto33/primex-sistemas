/**
 * Produtos próprios da Primex Sistemas.
 * Preços exibidos são apenas os já decididos comercialmente.
 * Ofertas sem preço aprovado entram sem valor, com chamada para conversa.
 */
export interface Product {
  id: string
  title: string
  audience: string
  description: string
  features: string[]
  price?: string
  ctaLabel: string
  ctaHref: string
  external?: boolean
  secondaryCtaLabel?: string
  secondaryCtaHref?: string
  icon: string
}

export const products: Product[] = [
  {
    id: "primex-credores",
    title: "PrimeX Credores",
    audience: "Para quem empresta dinheiro e cobra no caderno ou na planilha",
    description:
      "Controle de clientes, empréstimos, juros, parcelas e vencimentos, com fila de cobrança do dia e mensagem pronta para o WhatsApp. Funciona no celular e no computador.",
    features: [
      "Quem vence hoje e quem está atrasado, numa tela só",
      "Parcelas com juros, multa e mora calculados",
      "Pix copia-e-cola com o valor da parcela",
      "Comprovantes, recibo em PDF e backup dos dados",
    ],
    price: "Teste grátis por 7 dias, sem cartão · R$ 497 único ou R$ 49/mês",
    ctaLabel: "Conhecer e testar grátis",
    ctaHref: "https://credores.primexsistemas.com",
    external: true,
    icon: "Wallet",
  },
  {
    id: "eternityos",
    title: "EternityOS",
    audience: "Para funerárias e planos assistenciais",
    description:
      "Gestão completa da funerária: associados e contratos, cobrança na conta da própria empresa, fila de inadimplência, ordens de serviço e operação do dia a dia num sistema só.",
    features: [
      "Cobrança por Pix, boleto e carnê na conta da funerária",
      "Fila de inadimplência com mensagem pronta para o WhatsApp",
      "Contratos, dependentes e carteirinha com QR Code",
      "Ordens de serviço, capela, estoque e financeiro",
    ],
    price: "R$ 197/mês",
    ctaLabel: "Conhecer o EternityOS",
    ctaHref: "https://eternityos.primexsistemas.com/landing",
    external: true,
    icon: "HeartHandshake",
  },
  {
    id: "presenca-local",
    title: "Presença Local PrimeX",
    audience: "Para negócio local que quer ser encontrado no Google",
    description:
      "Organizamos as informações da empresa no Google e criamos página profissional com botão de WhatsApp, serviços, catálogo ou agenda conforme o negócio. E, se precisar, criamos sistema sob medida para gestão, atendimentos e rotina da empresa.",
    features: [
      "Informações da empresa no Google completas e conferidas",
      "Página profissional com botão direto para o WhatsApp",
      "Serviços, horários e fotos organizados",
      "Mostramos de graça como vocês aparecem na internet hoje",
      "No mercado local, só o perfil no Google costuma custar R$ 297–450, uma landing page R$ 900–2.500 e a gestão R$ 250–500/mês. Aqui vem tudo junto, sem promessa de resultado, ranking ou vendas",
    ],
    price: "R$ 497 de implantação + R$ 97/mês",
    ctaLabel: "Pedir avaliação gratuita",
    ctaHref: "/contato",
    secondaryCtaLabel: "Ver página modelo",
    secondaryCtaHref: "https://presenca.primexsistemas.com/modelo",
    icon: "MapPin",
  },
  {
    id: "crm-prospeccao",
    title: "CRM e Automação de Prospecção",
    audience: "Para quem vende para empresas e perde o controle das abordagens",
    description:
      "Funil de prospecção com fila do dia, follow-up de quem respondeu, no seu controle, histórico de cada negócio e mensagem de abordagem pronta. A oferta certa para cada perfil de cliente, sem ofertar o produto errado.",
    features: [
      "Fila do dia com prioridades, temperatura e funil de vendas",
      "Mensagem por nicho pronta para o WhatsApp, envio no seu controle",
      "Teto e intervalo anti-spam, com uma tentativa só para quem não respondeu",
      "Contato do dono só com fonte pública verificada, nunca inventado",
      "Teste acompanhado: a gente configura junto com você",
    ],
    price: "Teste grátis por 7 dias, sem cartão · R$ 49/mês para até 3 usuários · Usuário adicional: R$ 19/mês · Sem taxa de implantação",
    ctaLabel: "Pedir teste acompanhado do CRM",
    ctaHref: "/contato",
    icon: "TrendingUp",
  },
  {
    id: "atendimento-whatsapp",
    title: "PrimeX Atendimento WhatsApp",
    audience: "Para loja, clínica e oficina que atende e orça pelo WhatsApp",
    description:
      "Atendimento organizado na API oficial da Meta: caixa compartilhada, funil de conversa, respostas prontas e histórico de cada cliente. Sem robô não oficial e sem risco de banir o número da empresa.",
    features: [
      "Número oficial da empresa, com vários atendentes",
      "Funil: novo contato, orçamento, fechado e retorno",
      "Respostas prontas e histórico de cada conversa",
      "Quem envia e decide é a sua equipe; nada de envio automático escondido",
      "No mercado, montar atendimento com IA custa R$ 1.500–3.500 e R$ 500–1.500/mês. Aqui a entrada é menor, sem promessa de resultado",
    ],
    price: "R$ 997 de implantação + R$ 197/mês · Custos de conversa/template da Meta são do cliente, cobrados pela Meta à parte",
    ctaLabel: "Conversar sobre o atendimento",
    ctaHref: "/contato",
    icon: "MessageCircle",
  },
  {
    id: "agenda-online",
    title: "Agenda Online com Lembrete",
    audience: "Para salão, clínica e quem vive de horário marcado",
    description:
      "O cliente marca sozinho pelo celular, escolhe serviço e horário livre, e recebe lembrete para faltar menos. Você para de responder mensagem o dia todo só para agendar.",
    features: [
      "Página de agendamento com serviços e horários",
      "Lembrete de confirmação para reduzir falta",
      "Agenda do dia numa tela, no celular e no computador",
      "Histórico do cliente e retorno programado",
    ],
    price: "R$ 297 de implantação + R$ 49/mês · Lembrete por WhatsApp oficial tem custo de conversa/template da Meta à parte, do cliente",
    ctaLabel: "Ver a Agenda PrimeX",
    ctaHref: "https://agenda.primexsistemas.com",
    external: true,
    secondaryCtaLabel: "Entrar / baixar o app",
    secondaryCtaHref: "https://app.agenda.primexsistemas.com",
    icon: "CalendarCheck",
  },
  {
    id: "primex-ata",
    title: "PrimeX Ata",
    audience: "Para advogado, contador, consultor e quem faz reunião toda semana",
    description:
      "Você deixa o celular ou o computador gravando a reunião que já está acontecendo — presencial, no Meet, Zoom ou WhatsApp — e ele transcreve e monta a ata com decisões, tarefas, responsáveis e prazos. Sem robô entrando na sala e sem mandar a reunião para servidor de terceiros.",
    features: [
      "Grava pelo microfone ou pelo áudio compartilhado da chamada no computador",
      "Transcrição no próprio aparelho e ata pronta para conferir",
      "Decisões, tarefas com responsável e prazo, separados automaticamente",
      "Exporta em PDF, Word e mensagem pronta para o WhatsApp",
      "Tradutor da ata em português, inglês e espanhol",
      "Funciona sem conta; cadastro opcional sincroniza celular e computador",
      "Android: baixe o APK direto. iPhone: instale pela tela inicial do Safari",
    ],
    ctaLabel: "Abrir o PrimeX Ata",
    ctaHref: "https://ata.primexsistemas.com/app",
    external: true,
    secondaryCtaLabel: "Baixar o aplicativo Android (APK)",
    secondaryCtaHref: "https://ata.primexsistemas.com/PrimeX-Ata.apk",
    icon: "Mic",
  },
  {
    id: "cadeira-cheia",
    title: "Cadeira Cheia",
    audience: "Para barbearia que vive de horário marcado e furo de cliente",
    description:
      "Agenda online da barbearia com acesso por papel: o dono tem o acesso de administrador, cada barbeiro entra só na própria agenda e o cliente marca pelo link, sem baixar aplicativo, com área própria por link privado. Escolhe barbeiro e serviço e pode deixar sinal via Pix para faltar menos. Caixa, comissão e clube de assinatura no mesmo sistema. Dono e barbeiro recuperam a senha por link de e-mail, e o dono pode desativar ou reativar barbeiro. No clube de assinatura, o corte fica reservado ao agendar e só é debitado quando o atendimento é concluído; se cancelar, a reserva volta.",
    features: [
      "Dono administrador, barbeiro só na própria agenda e cliente com link privado",
      "Senha recuperável por link de e-mail para dono e barbeiro (dono também por códigos); trocar a senha encerra as sessões antigas e há botão para encerrar todas as sessões",
      "Dono pode desativar e reativar o acesso de cada barbeiro",
      "Agendamento pelo link, com duração real de cada serviço",
      "Sinal via Pix copia-e-cola, confirmado pela barbearia",
      "Fila de espera, lembrete e chamada pelo WhatsApp",
      "Caixa, comissão dos barbeiros, produtos e relatórios",
      "Clube de assinatura com corte reservado no agendamento e debitado só na conclusão, avaliações e histórico do cliente",
      "Instalável no celular, no Android e no iPhone",
    ],
    price: "Teste grátis por 7 dias, sem cartão · R$ 49/mês para até 3 barbeiros · R$ 79/mês de 4 a 6 barbeiros · Sem taxa de implantação",
    ctaLabel: "Conhecer o Cadeira Cheia",
    ctaHref: "https://barbearia.primexsistemas.com",
    external: true,
    secondaryCtaLabel: "Ver exemplo de agendamento",
    secondaryCtaHref: "https://barbearia.primexsistemas.com/b/barbearia-exemplo",
    icon: "Scissors",
  },
  {
    id: "primex-fiscal",
    title: "PrimeX Fiscal",
    audience: "Para lojas e escritórios de contabilidade",
    description:
      "Revisor de cadastro fiscal: suba o XML da NF-e/NFC-e ou a planilha de produtos e veja, item a item, o que revisar em NCM, CEST, CFOP, código de barras, CST e cClassTrib de IBS/CBS antes que a nota seja rejeitada.",
    features: [
      "Revisa XML, CSV e Excel, tudo no seu aparelho",
      "Aponta erro, possível redução e o que conferir com o contador",
      "Correção na tela e arquivo revisado para baixar",
      "Não inventa classificação nem substitui o contador",
      "Relatório pronto para enviar ao escritório de contabilidade",
    ],
    price: "Revisão feita para você a partir de R$ 300 por loja",
    ctaLabel: "Conhecer o PrimeX Fiscal",
    ctaHref: "https://fiscal.primexsistemas.com",
    external: true,
    secondaryCtaLabel: "Abrir o aplicativo",
    secondaryCtaHref: "https://app.fiscal.primexsistemas.com",
    icon: "ReceiptText",
  },
]
