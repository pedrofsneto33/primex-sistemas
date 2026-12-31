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
    id: "primex-sentinela",
    title: "PrimeX Sentinela",
    audience: "Carro-chefe PrimeX · Para quem recebe Pix e precisa investigar alerta com motivo, não caixa-preta",
    description:
      "Antifraude Pix explicável: cada Pix vira um caso investigável, com score determinístico, motivo de cada ponto para o analista contestar, decisão humana registrada e trilha de auditoria. Hoje é uma demonstração com dados fictícios: não há integração bancária ativa, não liquida Pix e não promete detectar toda fraude. A camada de decisão está pronta para integração futura com instituição parceira e homologação. O APK Android fica na página do Sentinela.",
    features: [
      "Score explicável: cada ponto tem um motivo que o analista pode contestar",
      "Decisão humana registrada, com trilha de auditoria do caso",
      "Demonstração com dados fictícios, sem integração bancária ativa e sem promessa de detectar toda fraude",
      "Fila de alertas e simulador de transação na demonstração",
      "APK Android disponível na página do Sentinela",
    ],
    price: "Demonstração com dados fictícios · Preço sob conversa",
    ctaLabel: "Abrir demonstração do Sentinela",
    ctaHref: "https://sentinela.primexsistemas.com/",
    external: true,
    secondaryCtaLabel: "Baixar APK Android do Sentinela",
    secondaryCtaHref: "https://sentinela.primexsistemas.com/PrimeX-Sentinela.apk",
    icon: "ShieldCheck",
  },
  {
    id: "primex-credores",
    title: "PrimeX Credores",
    audience: "Para quem empresta dinheiro e cobra no caderno ou na planilha",
    description:
      "Controle de clientes, empréstimos, juros, parcelas e vencimentos, com fila de cobrança do dia e mensagem pronta para você conferir e enviar pelo seu WhatsApp. Quer envio automático? Implementamos pela API oficial da Meta, com implementação e custos de uso à parte. Funciona no celular e no computador. Garantia de 7 dias corridos da conclusão da implantação acompanhada, confirmada por escrito no WhatsApp, com reembolso manual dos R$ 497 e da primeira mensalidade, se já cobrada, solicitado ao suporte.",
    features: [
      "Quem vence hoje e quem está atrasado, numa tela só",
      "Parcelas com juros, multa e mora calculados",
      "Pix copia-e-cola com o valor da parcela",
      "Comprovantes, recibo em PDF e backup dos dados",
      "Sócio removido perde o acesso na hora e o código de convite é trocado automaticamente",
      "Senha recuperável por códigos de uso único ou link de e-mail válido por 60 minutos, também de uso único",
      "Garantia de 7 dias corridos da conclusão da implantação acompanhada, confirmada por escrito no WhatsApp, com reembolso manual dos R$ 497 e da primeira mensalidade, se já cobrada, solicitado ao suporte",
    ],
    price: "R$ 497 pelo aplicativo + R$ 49/mês de manutenção e atualizações · Teste grátis por 7 dias, sem cartão (um por e-mail) · Primeira mensalidade só 30 dias após a aprovação dos R$ 497",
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
      "Cobrança por Pix, boleto e carnê na conta Asaas da própria funerária",
      "Fila de inadimplência com mensagem pronta para sua equipe conferir e enviar pelo WhatsApp; automação pela API oficial da Meta pode ser contratada à parte",
      "Contratos, dependentes e carteirinha com QR Code, sem CPF no link",
      "Ordens de serviço, capela, estoque e financeiro",
      "Dados de cada empresa isolados, com exportação dos seus dados",
    ],
    price: "Piloto de 7 dias, sem cartão · R$ 197/mês",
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
      "Perfil no Google, página profissional e gestão leve num pacote só, sem promessa de resultado, ranking ou vendas",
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
      "Funil de prospecção com fila do dia, follow-up de quem respondeu e mensagem de abordagem pronta. Hoje ele roda internamente na PrimeX: a versão multi-empresa está em preparação e a contratação ainda não está aberta. Entre na lista de abertura para ser avisado.",
    features: [
      "Fila do dia com prioridades, temperatura e funil de vendas",
      "Só WhatsApp, com mensagem por nicho pronta para conferir e enviar, um contato por vez; automação oficial só para quem já respondeu e autorizou contato, à parte",
      "Uma tentativa só: quem não respondeu fica em standby e não volta sozinho para a fila",
      "Contato do dono só com fonte pública verificada, nunca inventado",
      "Versão multi-empresa em preparação; contratação ainda não aberta",
    ],
    price: "Preço previsto: R$ 49/mês para até 3 usuários · Usuário adicional: R$ 19/mês · Sem taxa de implantação · Contratação ainda não aberta — lista de abertura",
    ctaLabel: "Entrar na lista de abertura do CRM",
    ctaHref: "/contato",
    icon: "TrendingUp",
  },
  {
    id: "atendimento-whatsapp",
    title: "PrimeX Atendimento WhatsApp",
    audience: "Para loja, clínica e oficina que atende e orça pelo WhatsApp",
    description:
      "Atendimento organizado na API oficial da Meta: caixa compartilhada, funil de conversa, respostas prontas e histórico de cada cliente. Sem robô não oficial: uso pela API oficial da Meta, respeitadas as políticas da plataforma.",
    features: [
      "Número oficial da empresa, com vários atendentes",
      "Funil: novo contato, orçamento, fechado e retorno",
      "Respostas prontas e histórico de cada conversa",
      "Sua equipe revisa, decide e envia; automação oficial configurada com você, nada escondido",
      "Implantação guiada e preço fechado por escrito, sem promessa de resultado",
    ],
    price: "R$ 997 de implantação + R$ 197/mês · Custos de conversa/template da Meta são do cliente, cobrados pela Meta à parte",
    ctaLabel: "Conversar sobre o atendimento",
    ctaHref: "/contato",
    icon: "MessageCircle",
  },
  {
    id: "agenda-online",
    title: "Agenda Online com Lembrete",
    audience: "Para salão, clínica, estética, oficina e pet shop",
    description:
      "O cliente marca pelo link, sem baixar aplicativo: escolhe serviço, profissional e horário livre. Você vê a agenda do dia numa tela e para de responder mensagem o dia todo só para agendar. Sem promessa de lotar a agenda: é organização, não marketplace nem emissão de nota fiscal.",
    features: [
      "Cliente marca pelo link: serviço, profissional e horário, sem baixar aplicativo",
      "Lista de espera com mensagem pronta para você conferir e chamar pelo seu WhatsApp; quer envio automático? Implementamos pela API oficial da Meta, à parte",
      "Cliente remarca ou cancela por link seguro",
      "Agenda do dia numa tela, no celular e no computador",
      "Histórico do cliente e retorno programado",
    ],
    price: "R$ 297 de implantação + R$ 49/mês · Teste grátis por 7 dias, com acesso total e sem cartão · Lembrete já vem escrito para você conferir e enviar pelo seu WhatsApp; envio automático pela API oficial da Meta é à parte, com custos de uso do cliente",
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
      "Você deixa o celular ou o computador gravando a reunião que já está acontecendo — presencial, no Meet, Zoom ou WhatsApp — e ele transcreve e monta a ata com resumo, decisões, responsáveis e prazos. Sem robô entrando na sala: o áudio nunca vai para servidor da PrimeX.",
    features: [
      "Grava pelo microfone, pelo áudio da chamada ou de um áudio enviado, e transcreve em português no próprio aparelho",
      "Ata com resumo, decisões, responsáveis e prazos, para conferência humana antes de usar",
      "Peça o consentimento de quem participa antes de gravar",
      "Exporta em PDF, Word e mensagem pronta para o WhatsApp",
      "Tradutor da ata em português, inglês e espanhol",
      "Sem conta, fica tudo no seu aparelho; conta gratuita opcional sincroniza celular e computador",
      "O áudio nunca vai para servidor da PrimeX",
      "Android: baixe o APK direto. iPhone: instale pela tela inicial do Safari",
    ],
    price: "Sem mensalidade para usar a ferramenta",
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
      "Fila de espera, lembrete e chamada com mensagem pronta para conferir e enviar pelo seu WhatsApp; envio automático pela API oficial da Meta à parte",
      "Caixa, comissão dos barbeiros, produtos e relatórios",
      "Clube de assinatura com corte reservado no agendamento e debitado só na conclusão, avaliações e histórico do cliente",
      "Instalável no celular, no Android e no iPhone",
    ],
    price: "R$ 49/mês para até 3 barbeiros ou R$ 441/ano · R$ 79/mês de 4 a 6 barbeiros ou R$ 711/ano · Mais de 6 barbeiros sob consulta · Plano anual com 25% de desconto · Plano grátis para 1 profissional, até 50 agendamentos por mês · Teste grátis por 7 dias, sem cartão (um por e-mail) e sem taxa de implantação",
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
      "Revisor de cadastro fiscal: suba o XML da NF-e/NFC-e ou a planilha de produtos e veja, item a item, o que revisar em NCM, CEST, CFOP, código de barras, CST e cClassTrib de IBS/CBS antes que a nota seja rejeitada. O arquivo fica só no seu navegador. Dá para ver um exemplo fictício sem login e, com conta gratuita, revisar o seu próprio arquivo.",
    features: [
      "Revisa XML, CSV e Excel, tudo no seu navegador — o arquivo não sai do aparelho",
      "Exemplo fictício sem login; conta gratuita para revisar o seu próprio arquivo",
      "Aponta erro, possível redução e o que conferir com o contador",
      "Correção na tela e arquivo revisado para baixar",
      "Não inventa classificação nem substitui o contador",
      "Revisão assistida por faixa de itens: R$ 300, R$ 600, R$ 1.000 ou R$ 1.500 por loja",
    ],
    price: "Exemplo fictício sem login · Conta gratuita para revisar o seu arquivo · Revisão assistida de R$ 300 a R$ 1.500 por loja, conforme a faixa de itens",
    ctaLabel: "Conhecer o PrimeX Fiscal",
    ctaHref: "https://fiscal.primexsistemas.com",
    external: true,
    secondaryCtaLabel: "Abrir o aplicativo",
    secondaryCtaHref: "https://app.fiscal.primexsistemas.com",
    icon: "ReceiptText",
  },
]
