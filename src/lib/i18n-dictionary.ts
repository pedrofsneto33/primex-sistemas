/**
 * Dicionário PT -> [ES, EN] do site PrimeX.
 * Chave: texto exato em português como renderizado (espaços normalizados).
 * Marca, nomes próprios de produto, preços em R$ e CNPJ ficam como estão.
 * Texto novo no site sem entrada aqui permanece em português nos outros
 * idiomas — adicione a entrada ao criar texto novo.
 */
export const dictionary: Record<string, [string, string]> = {
  // Navegação, cabeçalho e rodapé
  "PrimeX Sistemas — tecnologia para empresas que querem crescer": [
    "PrimeX Sistemas — tecnología para empresas que quieren crecer",
    "PrimeX Sistemas — technology for businesses that want to grow",
  ],
  Sistemas: ["Sistemas", "Systems"],
  Produtos: ["Productos", "Products"],
  Soluções: ["Soluciones", "Solutions"],
  Sobre: ["Nosotros", "About"],
  Projetos: ["Proyectos", "Projects"],
  Blog: ["Blog", "Blog"],
  Contato: ["Contacto", "Contact"],
  "Fale Conosco": ["Contáctanos", "Contact Us"],
  "Fale conosco": ["Contáctanos", "Contact us"],
  Principal: ["Principal", "Main"],
  Rodapé: ["Pie de página", "Footer"],
  Navegação: ["Navegación", "Navigation"],
  "Abrir menu": ["Abrir menú", "Open menu"],
  "Fechar menu": ["Cerrar menú", "Close menu"],
  "Primex Sistemas - Voltar ao início": [
    "Primex Sistemas - Volver al inicio",
    "Primex Sistemas - Back to home",
  ],
  "Fale conosco pelo WhatsApp": ["Escríbenos por WhatsApp", "Chat with us on WhatsApp"],
  "Atendimento remoto em toda a América do Sul, em português, espanhol e inglês. Empresa com CNPJ.": [
    "Atención remota en toda Sudamérica, en portugués, español e inglés. Empresa con CNPJ.",
    "Remote service across all of South America, in Portuguese, Spanish and English. Registered company (CNPJ).",
  ],
  "América do Sul · atendimento remoto em português, espanhol e inglês": [
    "Sudamérica · atención remota en portugués, español e inglés",
    "South America · remote service in Portuguese, Spanish and English",
  ],
  "Política de Privacidade": ["Política de Privacidad", "Privacy Policy"],
  "Presença Local PrimeX": ["Presencia Local PrimeX", "PrimeX Local Presence"],
  "CRM e Automação de Prospecção": [
    "CRM y Automatización de Prospección",
    "CRM and Prospecting Automation",
  ],
  "PrimeX Atendimento WhatsApp": ["PrimeX Atención WhatsApp", "PrimeX WhatsApp Support"],
  "Agenda Online com Lembrete": ["Agenda en Línea con Recordatorio", "Online Scheduling with Reminders"],
  "Baixar PrimeX Ata (Android)": ["Descargar PrimeX Ata (Android)", "Download PrimeX Ata (Android)"],
  "Cadeira Cheia (barbearia)": ["Cadeira Cheia (barbería)", "Cadeira Cheia (barbershop)"],

  // Hero e home
  "Atendimento em toda a América do Sul · PT, ES e EN": [
    "Atención en toda Sudamérica · PT, ES y EN",
    "Serving all of South America · PT, ES and EN",
  ],
  "Tecnologia para empresas que querem": [
    "Tecnología para empresas que quieren",
    "Technology for businesses that want to",
  ],
  "crescer.": ["crecer.", "grow."],
  "Produtos prontos para a rotina da sua empresa — e, quando nenhum pronto resolve, desenhamos e construímos sob medida: aplicativo instalável no celular, sistema interno ou automação para o seu processo. Atendemos empresas em toda a América do Sul, de forma remota, em português, espanhol e inglês.": [
    "Productos listos para la rutina de tu empresa — y, cuando ninguno resuelve, diseñamos y construimos a medida: aplicación instalable en el celular, sistema interno o automatización para tu proceso. Atendemos empresas en toda Sudamérica, de forma remota, en portugués, español e inglés.",
    "Ready-made products for your business routine — and when none of them fits, we design and build custom: an installable phone app, an internal system or automation for your process. We serve businesses across all of South America, remotely, in Portuguese, Spanish and English.",
  ],
  "App e sistema sob medida": ["App y sistema a medida", "Custom app and system"],
  "Ver produtos e preços": ["Ver productos y precios", "See products and prices"],
  "Pedir sistema sob medida": ["Pedir un sistema a medida", "Request a custom system"],
  "10 soluções": ["10 soluciones", "10 solutions"],
  "Sistema sob medida": ["Sistema a medida", "Custom system"],
  "Toda a América do Sul": ["Toda Sudamérica", "All of South America"],
  "Suporte seg a sex": ["Soporte de lun. a vie.", "Support Mon to Fri"],
  "O que a PrimeX faz": ["Lo que hace PrimeX", "What PrimeX does"],
  "Produtos prontos para usar": ["Productos listos para usar", "Ready-to-use products"],
  "10 soluções no ar": ["10 soluciones en línea", "10 solutions live"],
  "Do seu jeito": ["A tu manera", "Your way"],
  "Sites e presença digital": ["Sitios web y presencia digital", "Websites and digital presence"],
  "Automação e integrações": ["Automatización e integraciones", "Automation and integrations"],
  Rotina: ["Rutina", "Routine"],
  "Produto pronto ou sob medida: a PrimeX monta do jeito da sua empresa.": [
    "Producto listo o a medida: PrimeX lo arma a la manera de tu empresa.",
    "Ready-made or custom: PrimeX builds it your company's way.",
  ],
  "Produtos no ar": ["Productos en línea", "Products live"],
  "Sob medida": ["A medida", "Custom"],
  "Hoje na sua empresa": ["Hoy en tu empresa", "Today at your business"],
  "Você abre o celular e já sabe o que fazer.": [
    "Abres el celular y ya sabes qué hacer.",
    "You open your phone and already know what to do.",
  ],
  "Quem vence hoje, quem marcou amanhã, quem pediu orçamento. Tudo numa tela só.": [
    "Quién vence hoy, quién agendó para mañana, quién pidió presupuesto. Todo en una sola pantalla.",
    "Who is due today, who booked for tomorrow, who asked for a quote. All on one screen.",
  ],
  "Cliente vence hoje": ["Cliente vence hoy", "Client payment due today"],
  Cobrar: ["Cobrar", "Collect"],
  "Agenda de amanhã": ["Agenda de mañana", "Tomorrow's schedule"],
  "12 horários": ["12 horarios", "12 appointments"],
  "Orçamento novo no WhatsApp": ["Presupuesto nuevo en WhatsApp", "New quote request on WhatsApp"],
  Responder: ["Responder", "Reply"],
  "Pix recebido": ["Pix recibido", "Pix received"],
  // Sentinela (carro-chefe)
  "Carro-chefe PrimeX · Antifraude Pix explicável": [
    "Producto insignia PrimeX · Antifraude Pix explicable",
    "PrimeX flagship · Explainable Pix anti-fraud",
  ],
  "Cada Pix vira um": ["Cada Pix se convierte en un", "Every Pix becomes an"],
  "caso investigável.": ["caso investigable.", "investigable case."],
  "O PrimeX Sentinela mostra por que um Pix chamou atenção: cada ponto do score tem um motivo que o analista pode contestar, a decisão é humana e fica registrada, com trilha de auditoria. É uma demonstração com dados fictícios, sem integração bancária ativa — e sem promessa de detectar toda fraude. A PrimeX também tem produtos prontos e sistema sob medida para empresas em toda a América do Sul, em português, espanhol e inglês.": [
    "PrimeX Sentinela muestra por qué un Pix llamó la atención: cada punto del score tiene un motivo que el analista puede impugnar, la decisión es humana y queda registrada, con pista de auditoría. Es una demostración con datos ficticios, sin integración bancaria activa — y sin promesa de detectar todo fraude. PrimeX también tiene productos listos y sistemas a medida para empresas en toda Sudamérica, en portugués, español e inglés.",
    "PrimeX Sentinela shows why a Pix raised attention: every score point has a reason the analyst can challenge, the decision is human and recorded, with an audit trail. It is a demo with fictional data, with no active bank integration — and no promise to detect every fraud. PrimeX also offers ready-made products and custom systems for businesses across South America, in Portuguese, Spanish and English.",
  ],
  "Veja o caso em 21 segundos.": ["Mira el caso en 21 segundos.", "See the case in 21 seconds."],
  "Um Pix suspeito, a nota de risco e o motivo de cada ponto — para sua equipe decidir sem achismo.": [
    "Un Pix sospechoso, la nota de riesgo y el motivo de cada punto — para que tu equipo decida sin suposiciones.",
    "A suspicious Pix, the risk score and the reason for each point — so your team decides without guesswork.",
  ],
  "Demonstração com dados fictícios, ainda sem integração bancária.": [
    "Demostración con datos ficticios, aún sin integración bancaria.",
    "Demo with fictional data, no bank integration yet.",
  ],
  "PrimeX Sentinela — demonstração com dados fictícios.": [
    "PrimeX Sentinela — demostración con datos ficticios.",
    "PrimeX Sentinela — demo with fictional data.",
  ],
  "PrimeX Sentinela — risco Pix explicado, decisão humana | PrimeX Sistemas": [
    "PrimeX Sentinela — riesgo Pix explicado, decisión humana | PrimeX Sistemas",
    "PrimeX Sentinela — explained Pix risk, human decision | PrimeX Sistemas",
  ],
  "Integração e usos do Sentinela": ["Integración y usos de Sentinela", "Sentinela integration and uses"],
  "PrimeX Sentinela — risco Pix com decisão humana": [
    "PrimeX Sentinela — riesgo Pix con decisión humana",
    "PrimeX Sentinela — Pix risk with human decision",
  ],
  "Avaliação de risco transacional explicável, integrada à sua fintech por API/webhook. Começa com piloto sombra de 30 dias: avalia e registra, sem decidir e sem movimentar Pix, e termina com relatório de precisão, recall e falso positivo nos seus dados. Hoje não há integração bancária ativa — a integração é construída com a empresa parceira, com sandbox, dados rotulados, LGPD e contrato.": [
    "Evaluación de riesgo transaccional explicable, integrada a tu fintech por API/webhook. Empieza con un piloto sombra de 30 días: evalúa y registra, sin decidir y sin mover Pix, y termina con un informe de precisión, recall y falsos positivos en tus datos. Hoy no hay integración bancaria activa — la integración se construye con la empresa socia, con sandbox, datos etiquetados, LGPD y contrato.",
    "Explainable transaction risk assessment, integrated with your fintech via API/webhook. It starts with a 30-day shadow pilot: it assesses and records, without deciding and without moving Pix, and ends with a report on precision, recall and false positives in your data. There is no active bank integration today — the integration is built with the partner company, with sandbox, labeled data, LGPD and a contract.",
  ],
  "Conhecer o Sentinela": ["Conocer Sentinela", "Meet Sentinela"],
  "Onde o Sentinela ajuda a sua equipe a decidir": [
    "Dónde Sentinela ayuda a tu equipo a decidir",
    "Where Sentinela helps your team decide",
  ],
  "Avaliação de risco explicável para quem paga, repassa ou desembolsa: fornecedor novo, TED, boleto e transferência com sinais adaptados a cada trilho, cadastro com padrão de risco, marketplace, financeira e fila de análise de cooperativa. Cada alerta vem com os motivos em português e a decisão é sempre de uma pessoa da sua equipe, registrada com justificativa.": [
    "Evaluación de riesgo explicable para quien paga, transfiere o desembolsa: proveedor nuevo, TED, boleto y transferencia con señales adaptadas a cada riel, registro con patrón de riesgo, marketplace, financiera y fila de análisis de cooperativa. Cada alerta viene con los motivos y la decisión es siempre de una persona de tu equipo, registrada con justificación.",
    "Explainable risk assessment for those who pay, pass through or disburse: new suppliers, TED, boletos and transfers with signals adapted to each rail, registrations with risk patterns, marketplaces, finance companies and cooperative review queues. Every alert comes with its reasons and the decision is always made by a person on your team, recorded with justification.",
  ],
  "O Sentinela não movimenta Pix, não consulta banco sozinho, não prova crime, não substitui PLD/compliance e não bloqueia ninguém sozinho.": [
    "Sentinela no mueve Pix, no consulta bancos por sí solo, no prueba delitos, no sustituye PLD/compliance y no bloquea a nadie por sí solo.",
    "Sentinela does not move Pix, does not query banks on its own, does not prove crime, does not replace AML/compliance and does not block anyone on its own.",
  ],
  "Abrir demonstração do Sentinela": ["Abrir la demostración de Sentinela", "Open the Sentinela demo"],
  "Baixar APK Android do Sentinela": ["Descargar el APK Android de Sentinela", "Download the Sentinela Android APK"],
  "Carro-chefe": ["Producto insignia", "Flagship"],
  "Antifraude Pix explicável": ["Antifraude Pix explicable", "Explainable Pix anti-fraud"],
  "Score explicável, ponto a ponto": ["Score explicable, punto por punto", "Explainable score, point by point"],
  Motivo: ["Motivo", "Reason"],
  "Decisão humana registrada": ["Decisión humana registrada", "Recorded human decision"],
  Analista: ["Analista", "Analyst"],
  "Trilha de auditoria do caso": ["Pista de auditoría del caso", "Case audit trail"],
  Contestável: ["Impugnable", "Challengeable"],
  "Demonstração com dados fictícios": ["Demostración con datos ficticios", "Demo with fictional data"],
  "Sem banco": ["Sin banco", "No bank"],
  "Sem caixa-preta: o analista vê o motivo de cada ponto, decide e registra.": [
    "Sin caja negra: el analista ve el motivo de cada punto, decide y registra.",
    "No black box: the analyst sees the reason for each point, decides and records it.",
  ],
  "Começando pelo Sentinela.": ["Empezando por Sentinela.", "Starting with Sentinela."],
  "O carro-chefe é o PrimeX Sentinela, em demonstração com dados fictícios e preço sob conversa. Os demais produtos seguem com preço na página: escolha pelo seu problema, não pelo nome do sistema.": [
    "El producto insignia es PrimeX Sentinela, en demostración con datos ficticios y precio a conversar. Los demás productos siguen con precio en la página: elige por tu problema, no por el nombre del sistema.",
    "The flagship is PrimeX Sentinela, in a demo with fictional data and price on request. The other products keep their prices on the page: choose by your problem, not by the system name.",
  ],
  "Carro-chefe PrimeX · Para quem recebe Pix e precisa investigar alerta com motivo, não caixa-preta": [
    "Producto insignia PrimeX · Para quien recibe Pix y necesita investigar alertas con motivo, no caja negra",
    "PrimeX flagship · For those who receive Pix and need to investigate alerts with reasons, not a black box",
  ],
  "Antifraude Pix explicável: cada Pix vira um caso investigável, com score determinístico, motivo de cada ponto para o analista contestar, decisão humana registrada e trilha de auditoria. Hoje é uma demonstração com dados fictícios: não há integração bancária ativa, não liquida Pix e não promete detectar toda fraude. A camada de decisão está pronta para integração futura com instituição parceira e homologação. O APK Android fica na página do Sentinela.": [
    "Antifraude Pix explicable: cada Pix se convierte en un caso investigable, con score determinístico, motivo de cada punto para que el analista lo impugne, decisión humana registrada y pista de auditoría. Hoy es una demostración con datos ficticios: no hay integración bancaria activa, no liquida Pix y no promete detectar todo fraude. La capa de decisión está lista para una futura integración con una institución socia y homologación. El APK Android está en la página de Sentinela.",
    "Explainable Pix anti-fraud: every Pix becomes an investigable case, with a deterministic score, a reason for each point for the analyst to challenge, a recorded human decision and an audit trail. Today it is a demo with fictional data: there is no active bank integration, it does not settle Pix and it does not promise to detect every fraud. The decision layer is ready for future integration with a partner institution and certification. The Android APK is on the Sentinela page.",
  ],
  "Score explicável: cada ponto tem um motivo que o analista pode contestar": [
    "Score explicable: cada punto tiene un motivo que el analista puede impugnar",
    "Explainable score: each point has a reason the analyst can challenge",
  ],
  "Decisão humana registrada, com trilha de auditoria do caso": [
    "Decisión humana registrada, con pista de auditoría del caso",
    "Recorded human decision, with a case audit trail",
  ],
  "Demonstração com dados fictícios, sem integração bancária ativa e sem promessa de detectar toda fraude": [
    "Demostración con datos ficticios, sin integración bancaria activa y sin promesa de detectar todo fraude",
    "Demo with fictional data, no active bank integration and no promise to detect every fraud",
  ],
  // Hero Sentinela (faltava no dicionario: ES mostrava portugues)
  "Uma empresa de 3 dias pede": ["Una empresa de 3 días pide", "A 3-day-old company asks for"],
  "Você pagaria?": ["¿La pagarías?", "Would you pay it?"],
  "O PrimeX Sentinela junta os sinais de alerta de um Pix, dá uma nota de risco de 0 a 100 e mostra o motivo de cada ponto. Sua equipe decide: liberar, conferir ou reter.": [
    "PrimeX Sentinela reúne las señales de alerta de un Pix, da una nota de riesgo de 0 a 100 y muestra el motivo de cada punto. Tu equipo decide: liberar, revisar o retener.",
    "PrimeX Sentinela gathers the warning signs of a Pix payment, scores the risk from 0 to 100 and shows the reason for each point. Your team decides: release, review or hold.",
  ],
  "Para financeiro de empresas, cooperativas e fintechs.": [
    "Para áreas financieras de empresas, cooperativas y fintechs.",
    "For finance teams at companies, cooperatives and fintechs.",
  ],
  "Ver o caso suspeito": ["Ver el caso sospechoso", "See the suspicious case"],
  "Precisa de um sistema para o seu processo?": [
    "¿Necesitas un sistema para tu proceso?",
    "Need a system for your process?",
  ],
  "Falar com a PrimeX": ["Hablar con PrimeX", "Talk to PrimeX"],
  "Produtos prontos": ["Productos listos", "Ready-made products"],
  Detalhes: ["Detalles", "Details"],
  "Dez soluções.": ["Diez soluciones.", "Ten solutions."],
  "Preço na página.": ["Precio en la página.", "Prices on the page."],
  "Cada um resolve uma dor concreta da rotina. Escolha pelo seu problema, não pelo nome do sistema.": [
    "Cada uno resuelve un dolor concreto de la rutina. Elige por tu problema, no por el nombre del sistema.",
    "Each one solves a concrete pain in your routine. Choose by your problem, not by the system's name.",
  ],

  // Produtos
  "Para quem empresta dinheiro e cobra no caderno ou na planilha": [
    "Para quien presta dinero y lleva las cuentas en un cuaderno o en una hoja de cálculo",
    "For people who lend money and track collections in a notebook or spreadsheet",
  ],
  "Controle de clientes, empréstimos, juros, parcelas e vencimentos, com fila de cobrança do dia e mensagem pronta para você conferir e enviar pelo seu WhatsApp. Quer envio automático? Implementamos pela API oficial da Meta, com implementação e custos de uso à parte. Funciona no celular e no computador. Garantia de 7 dias corridos da conclusão da implantação acompanhada, confirmada por escrito no WhatsApp, com reembolso manual dos R$ 497 e da primeira mensalidade, se já cobrada, solicitado ao suporte.": [
    "Controla clientes, préstamos, intereses, cuotas y vencimientos, con la lista de cobros del día y el mensaje ya redactado para revisarlo y enviarlo desde tu WhatsApp. ¿Quieres que se envíe solo? Implementamos el envío automático con la API oficial de Meta, con la puesta en marcha y los costos de uso por separado. Funciona en el celular y en la computadora. Garantía de 7 días calendario desde que termina la puesta en marcha guiada, confirmada por escrito en WhatsApp, con reembolso manual de R$ 497 y de la primera mensualidad, si ya se cobró, solicitándolo a soporte.",
    "Control clients, loans, interest, installments and due dates, with a daily collection queue and messages ready for you to check and send from your WhatsApp. Want automatic sending? We set it up through Meta official API, with setup and usage costs priced separately. Works on phone and computer. 7-calendar-day guarantee from completion of the guided setup, confirmed in writing on WhatsApp, with a manual refund of the R$ 497 and the first monthly payment, if already charged, requested from support.",
  ],
  // Corpo do card Credores frase a frase (mobile quebra a descrição em
  // parágrafos por frase; a entrada combinada acima só casa no desktop).
  "Controle de clientes, empréstimos, juros, parcelas e vencimentos, com fila de cobrança do dia e mensagem pronta para você conferir e enviar pelo seu WhatsApp.": [
    "Controla clientes, préstamos, intereses, cuotas y vencimientos, con la lista de cobros del día y el mensaje ya redactado para revisarlo y enviarlo desde tu WhatsApp.",
    "Control of clients, loans, interest, installments and due dates, with a daily collection queue and messages ready for you to check and send from your WhatsApp.",
  ],
  "Quer envio automático? Implementamos pela API oficial da Meta, com implementação e custos de uso à parte.": [
    "¿Quieres que se envíe solo? Implementamos el envío automático con la API oficial de Meta, con la puesta en marcha y los costos de uso por separado.",
    "Want automatic sending? We set it up through Meta official API, with setup and usage costs priced separately.",
  ],
  "Funciona no celular e no computador.": [
    "Funciona en el celular y en la computadora.",
    "Works on phone and computer.",
  ],
  "Garantia de 7 dias corridos da conclusão da implantação acompanhada, confirmada por escrito no WhatsApp, com reembolso manual dos R$ 497 e da primeira mensalidade, se já cobrada, solicitado ao suporte.": [
    "Garantía de 7 días calendario desde que termina la puesta en marcha guiada, confirmada por escrito en WhatsApp, con reembolso manual de R$ 497 y de la primera mensualidad, si ya se cobró, solicitándolo a soporte.",
    "7-calendar-day guarantee from completion of the guided setup, confirmed in writing on WhatsApp, with a manual refund of the R$ 497 and the first monthly payment, if already charged, requested from support.",
  ],
  "Garantia de 7 dias corridos da conclusão da implantação acompanhada, confirmada por escrito no WhatsApp, com reembolso manual dos R$ 497 e da primeira mensalidade, se já cobrada, solicitado ao suporte": [
    "Garantía de 7 días calendario desde que termina la puesta en marcha guiada, confirmada por escrito en WhatsApp, con reembolso manual de R$ 497 y de la primera mensualidad, si ya se cobró, solicitándolo a soporte",
    "7-calendar-day guarantee from completion of the guided setup, confirmed in writing on WhatsApp, with a manual refund of the R$ 497 and the first monthly payment, if already charged, requested from support",
  ],
  "Quem vence hoje e quem está atrasado, numa tela só": [
    "Quién vence hoy y quién tiene pagos atrasados, en una sola pantalla",
    "Who is due today and who is overdue, on one screen",
  ],
  "Parcelas com juros, multa e mora calculados": [
    "Cuotas con intereses, multa y cargos por mora calculados",
    "Installments with interest, penalties and late fees calculated",
  ],
  "Pix copia-e-cola com o valor da parcela": [
    "Pix copia y pega con el importe de la cuota",
    "Pix copy-and-paste with the installment amount",
  ],
  "Comprovantes, recibo em PDF e backup dos dados": [
    "Comprobantes, recibo en PDF y copia de seguridad de los datos",
    "Receipts, PDF invoices and data backup",
  ],
  "Teste grátis por 7 dias, sem cartão": [
    "Prueba gratis por 7 días, sin tarjeta",
    "Free 7-day trial, no card required",
  ],
  "R$ 497 pelo aplicativo + R$ 49/mês de manutenção e atualizações": [
    "R$ 497 por la app + R$ 49/mes de mantenimiento y actualizaciones",
    "R$ 497 for the app + R$ 49/month for maintenance and updates",
  ],
  // Fragmentos do PriceText mobile (ProductsSection quebra o preço em spans).
  "pelo aplicativo +": ["por la app +", "for the app +"],
  "de manutenção e atualizações": [
    "de mantenimiento y actualizaciones",
    "for maintenance and updates",
  ],
  "Conhecer e testar grátis": ["Verla y probarla gratis", "See it and try for free"],
  "Para funerárias e planos assistenciais": [
    "Para funerarias y planes asistenciales",
    "For funeral homes and assistance plans",
  ],
  "Gestão completa da funerária: associados e contratos, cobrança na conta da própria empresa, fila de inadimplência, ordens de serviço e operação do dia a dia num sistema só.": [
    "Gestión completa de la funeraria: afiliados y contratos, cobranza en la cuenta de la propia empresa, fila de morosidad, órdenes de servicio y operación diaria en un solo sistema.",
    "Complete funeral home management: members and contracts, billing into the company's own account, delinquency queue, service orders and day-to-day operations in one system.",
  ],
  "Cobrança por Pix, boleto e carnê na conta da funerária": [
    "Cobranza por Pix, boleto y carnê en la cuenta de la funeraria",
    "Billing by Pix, bank slip and payment booklet into the funeral home's account",
  ],
  "Fila de inadimplência com mensagem pronta para o WhatsApp": [
    "Fila de morosidad con mensaje listo para WhatsApp",
    "Delinquency queue with ready-to-send WhatsApp messages",
  ],
  "Contratos, dependentes e carteirinha com QR Code": [
    "Contratos, dependientes y credencial con código QR",
    "Contracts, dependents and member card with QR code",
  ],
  "Ordens de serviço, capela, estoque e financeiro": [
    "Órdenes de servicio, capilla, inventario y finanzas",
    "Service orders, chapel, inventory and finance",
  ],
  "Conhecer o EternityOS": ["Conocer EternityOS", "See EternityOS"],
  "Para negócio local que quer ser encontrado no Google": [
    "Para negocios locales que quieren ser encontrados en Google",
    "For local businesses that want to be found on Google",
  ],
  "Organizamos as informações da empresa no Google e criamos página profissional com botão de WhatsApp, serviços, catálogo ou agenda conforme o negócio. E, se precisar, criamos sistema sob medida para gestão, atendimentos e rotina da empresa.": [
    "Organizamos la información de la empresa en Google y creamos una página profesional con botón de WhatsApp, servicios, catálogo o agenda según el negocio. Y, si hace falta, creamos un sistema a medida para gestión, atención y rutina de la empresa.",
    "We organize your business information on Google and build a professional page with a WhatsApp button, services, catalog or scheduling, depending on the business. And if needed, we build a custom system for management, service and daily routine.",
  ],
  "Informações da empresa no Google completas e conferidas": [
    "Información de la empresa en Google completa y verificada",
    "Complete, verified business information on Google",
  ],
  "Página profissional com botão direto para o WhatsApp": [
    "Página profesional con botón directo a WhatsApp",
    "Professional page with a direct WhatsApp button",
  ],
  "Serviços, horários e fotos organizados": [
    "Servicios, horarios y fotos organizados",
    "Services, hours and photos organized",
  ],
  "Mostramos de graça como vocês aparecem na internet hoje": [
    "Mostramos gratis cómo aparecen hoy en internet",
    "We show you for free how you appear online today",
  ],
  "Perfil no Google, página profissional e gestão leve num pacote só, sem promessa de resultado, ranking ou vendas": [
    "Perfil de Google, página profesional y gestión ligera en un solo paquete, sin promesa de resultados, posicionamiento o ventas",
    "Google profile, professional page and light management in one package, with no promise of results, ranking or sales",
  ],
  "R$ 497 de implantação + R$ 97/mês": [
    "R$ 497 de implementación + R$ 97/mes",
    "R$ 497 setup + R$ 97/month",
  ],
  "Pedir avaliação gratuita": ["Pedir evaluación gratuita", "Request a free assessment"],
  "Ver página modelo": ["Ver página modelo", "See sample page"],
  "Para quem vende para empresas e perde o controle das abordagens": [
    "Para quien vende a empresas y pierde el control de los contactos",
    "For people who sell to businesses and lose track of outreach",
  ],
  "Fila do dia com prioridades, temperatura e funil de vendas": [
    "Fila del día con prioridades, temperatura y embudo de ventas",
    "Daily queue with priorities, lead temperature and sales funnel",
  ],
  "Contato do dono só com fonte pública verificada, nunca inventado": [
    "Contacto del dueño solo con fuente pública verificada, nunca inventado",
    "Owner contact only from a verified public source, never invented",
  ],
  "R$ 49/mês para até 3 usuários": ["R$ 49/mes para hasta 3 usuarios", "R$ 49/month for up to 3 users"],
  "Usuário adicional: R$ 19/mês": ["Usuario adicional: R$ 19/mes", "Additional user: R$ 19/month"],
  "Sem taxa de implantação": ["Sin costo de implementación", "No setup fee"],
  "Para loja, clínica e oficina que atende e orça pelo WhatsApp": [
    "Para tiendas, clínicas y talleres que atienden y cotizan por WhatsApp",
    "For stores, clinics and workshops that serve and quote via WhatsApp",
  ],
  "Atendimento organizado na API oficial da Meta: caixa compartilhada, funil de conversa, respostas prontas e histórico de cada cliente. Sem robô não oficial: uso pela API oficial da Meta, respeitadas as políticas da plataforma.": [
    "Atención organizada en la API oficial de Meta: bandeja compartida, embudo de conversación, respuestas listas e historial de cada cliente. Sin robots no oficiales: uso mediante la API oficial de Meta, respetando las políticas de la plataforma.",
    "Organized support on Meta's official API: shared inbox, conversation funnel, ready replies and each client's history. No unofficial bots: use through Meta's official API, respecting platform policies.",
  ],
  "Número oficial da empresa, com vários atendentes": [
    "Número oficial de la empresa, con varios agentes",
    "Official company number, with multiple agents",
  ],
  "Funil: novo contato, orçamento, fechado e retorno": [
    "Embudo: nuevo contacto, presupuesto, cerrado y retorno",
    "Funnel: new contact, quote, closed and follow-up",
  ],
  "Respostas prontas e histórico de cada conversa": [
    "Respuestas listas e historial de cada conversación",
    "Ready replies and history of every conversation",
  ],
  "Sua equipe revisa, decide e envia; automação oficial configurada com você, nada escondido": [
    "Tu equipo revisa, decide y envía; automatización oficial configurada contigo, nada oculto",
    "Your team reviews, decides and sends; official automation set up with you, nothing hidden",
  ],
  "Implantação guiada e preço fechado por escrito, sem promessa de resultado": [
    "Implementación guiada y precio cerrado por escrito, sin promesa de resultados",
    "Guided setup and fixed price in writing, with no promise of results",
  ],
  "R$ 997 de implantação + R$ 197/mês": [
    "R$ 997 de implementación + R$ 197/mes",
    "R$ 997 setup + R$ 197/month",
  ],
  "Custos de conversa/template da Meta são do cliente, cobrados pela Meta à parte": [
    "Los costos de conversación/plantilla de Meta son del cliente, cobrados por Meta por separado",
    "Meta conversation/template costs are the client's, charged separately by Meta",
  ],
  "Conversar sobre o atendimento": ["Hablar sobre la atención", "Talk about the support setup"],
  "Para salão, clínica, estética, oficina e pet shop": [
    "Para salones, clínicas, estética, talleres y pet shops",
    "For salons, clinics, aesthetics, workshops and pet shops",
  ],
  "O cliente marca sozinho pelo celular, escolhe serviço e horário livre, e recebe lembrete para faltar menos. Você para de responder mensagem o dia todo só para agendar.": [
    "El cliente agenda solo desde el celular, elige servicio y horario libre, y recibe un recordatorio para faltar menos. Dejas de responder mensajes todo el día solo para agendar.",
    "Clients book on their own by phone, choose the service and an open time, and get a reminder so they miss less. You stop answering messages all day just to schedule.",
  ],
  "Página de agendamento com serviços e horários": [
    "Página de agendamiento con servicios y horarios",
    "Booking page with services and times",
  ],
  "Lembrete de confirmação para reduzir falta": [
    "Recordatorio de confirmación para reducir ausencias",
    "Confirmation reminder to reduce no-shows",
  ],
  "Agenda do dia numa tela, no celular e no computador": [
    "Agenda del día en una pantalla, en el celular y en la computadora",
    "The day's schedule on one screen, on phone and computer",
  ],
  "Histórico do cliente e retorno programado": [
    "Historial del cliente y retorno programado",
    "Client history and scheduled follow-up",
  ],
  "R$ 297 de implantação + R$ 49/mês": [
    "R$ 297 de implementación + R$ 49/mes",
    "R$ 297 setup + R$ 49/month",
  ],
  "Lembrete já vem escrito para você conferir e enviar pelo seu WhatsApp; envio automático pela API oficial da Meta é à parte, com custos de uso do cliente": [
    "El recordatorio ya viene redactado para que lo revises y lo envíes por tu WhatsApp; el envío automático por la API oficial de Meta es por separado, con costos de uso del cliente",
    "Reminders come pre-written for you to check and send from your WhatsApp; automatic sending through Meta official API is priced separately, with usage costs on the client",
  ],
  "Ver a Agenda PrimeX": ["Ver la Agenda PrimeX", "See PrimeX Agenda"],
  "Entrar / baixar o app": ["Entrar / descargar la app", "Sign in / download the app"],
  "Para advogado, contador, consultor e quem faz reunião toda semana": [
    "Para abogados, contadores, consultores y quien tiene reuniones cada semana",
    "For lawyers, accountants, consultants and anyone in meetings every week",
  ],
  "Você deixa o celular ou o computador gravando a reunião que já está acontecendo — presencial, no Meet, Zoom ou WhatsApp — e ele transcreve e monta a ata com decisões, tarefas, responsáveis e prazos. Sem robô entrando na sala e sem mandar a reunião para servidor de terceiros.": [
    "Dejas el celular o la computadora grabando la reunión que ya está ocurriendo — presencial, en Meet, Zoom o WhatsApp — y transcribe y arma el acta con decisiones, tareas, responsables y plazos. Sin robots entrando a la sala y sin enviar la reunión a servidores de terceros.",
    "You let your phone or computer record the meeting already happening — in person, on Meet, Zoom or WhatsApp — and it transcribes and builds the minutes with decisions, tasks, owners and deadlines. No bot joining the room and no sending the meeting to third-party servers.",
  ],
  "Grava pelo microfone ou pelo áudio compartilhado da chamada no computador": [
    "Graba por el micrófono o por el audio compartido de la llamada en la computadora",
    "Records via microphone or the call's shared audio on the computer",
  ],
  "Transcrição no próprio aparelho e ata pronta para conferir": [
    "Transcripción en el propio dispositivo y acta lista para revisar",
    "Transcription on the device itself and minutes ready to review",
  ],
  "Decisões, tarefas com responsável e prazo, separados automaticamente": [
    "Decisiones, tareas con responsable y plazo, separados automáticamente",
    "Decisions, tasks with owner and deadline, separated automatically",
  ],
  "Exporta em PDF, Word e mensagem pronta para o WhatsApp": [
    "Exporta en PDF, Word y mensaje listo para WhatsApp",
    "Exports to PDF, Word and a ready WhatsApp message",
  ],
  "Tradutor da ata em português, inglês e espanhol": [
    "Traductor del acta en portugués, inglés y español",
    "Minutes translator in Portuguese, English and Spanish",
  ],
  "Funciona sem conta; cadastro opcional sincroniza celular e computador": [
    "Funciona sin cuenta; el registro opcional sincroniza celular y computadora",
    "Works without an account; optional sign-up syncs phone and computer",
  ],
  "Android: baixe o APK direto. iPhone: instale pela tela inicial do Safari": [
    "Android: descarga el APK directo. iPhone: instala desde la pantalla de inicio de Safari",
    "Android: download the APK directly. iPhone: install from Safari's home screen",
  ],
  "Preço sob conversa": ["Precio a conversar", "Price on request"],
  "Abrir o PrimeX Ata": ["Abrir PrimeX Ata", "Open PrimeX Ata"],
  "Baixar o aplicativo Android (APK)": [
    "Descargar la aplicación Android (APK)",
    "Download the Android app (APK)",
  ],
  "Para barbearia que vive de horário marcado e furo de cliente": [
    "Para barberías que viven de horarios agendados y clientes que faltan",
    "For barbershops that live by appointments and client no-shows",
  ],
  "Agenda online da barbearia com acesso por papel: o dono tem o acesso de administrador, cada barbeiro entra só na própria agenda e o cliente marca pelo link, sem baixar aplicativo, com área própria por link privado. Escolhe barbeiro e serviço e pode deixar sinal via Pix para faltar menos. Caixa, comissão e clube de assinatura no mesmo sistema. Dono e barbeiro recuperam a senha por link de e-mail, e o dono pode desativar ou reativar barbeiro. No clube de assinatura, o corte fica reservado ao agendar e só é debitado quando o atendimento é concluído; se cancelar, a reserva volta.": [
    "Agenda en línea de la barbería con acceso por rol: el dueño tiene el acceso de administrador, cada barbero entra solo a su propia agenda y el cliente agenda por el enlace, sin descargar aplicación, con área propia por enlace privado. Elige barbero y servicio y puede dejar una seña vía Pix para faltar menos. Caja, comisiones y club de suscripción en el mismo sistema. El dueño y el barbero recuperan la contraseña por enlace de correo electrónico, y el dueño puede desactivar o reactivar a un barbero. En el club de suscripción, el corte queda reservado al agendar y solo se debita cuando el servicio se concluye; si se cancela, la reserva vuelve.",
    "Online barbershop scheduling with role-based access: the owner has administrator access, each barber only sees their own schedule, and clients book through the link, without downloading an app, with their own area via a private link. They choose barber and service and can leave a Pix deposit to miss less. Cash register, commissions and subscription club in the same system. Owner and barber recover their password via an email link, and the owner can deactivate or reactivate a barber. In the subscription club, the haircut is reserved when booking and only debited when the appointment is completed; if cancelled, the reservation is returned.",
  ],
  "Dono administrador, barbeiro só na própria agenda e cliente com link privado": [
    "Dueño administrador, barbero solo en su propia agenda y cliente con enlace privado",
    "Owner as administrator, barber only on their own schedule and client with a private link",
  ],
  "Senha recuperável por link de e-mail para dono e barbeiro (dono também por códigos); trocar a senha encerra as sessões antigas e há botão para encerrar todas as sessões": [
    "Contraseña recuperable por enlace de correo electrónico para el dueño y el barbero (el dueño también por códigos); cambiar la contraseña cierra las sesiones anteriores y hay un botón para cerrar todas las sesiones",
    "Password recovery via email link for owner and barber (owner also via codes); changing the password ends previous sessions and there is a button to sign out all sessions",
  ],
  "Dono pode desativar e reativar o acesso de cada barbeiro": [
    "El dueño puede desactivar y reactivar el acceso de cada barbero",
    "The owner can deactivate and reactivate each barber's access",
  ],
  "Agendamento pelo link, com duração real de cada serviço": [
    "Agendamiento por enlace, con duración real de cada servicio",
    "Booking by link, with each service's real duration",
  ],
  "Sinal via Pix copia-e-cola, confirmado pela barbearia": [
    "Seña vía Pix copia y pega, confirmada por la barbería",
    "Deposit via Pix copy-and-paste, confirmed by the barbershop",
  ],
  "Fila de espera, lembrete e chamada com mensagem pronta para conferir e enviar pelo seu WhatsApp; envio automático pela API oficial da Meta à parte": [
    "Lista de espera, recordatorio y aviso con mensaje listo para revisar y enviar por tu WhatsApp; envío automático por la API oficial de Meta con costo adicional",
    "Waitlist, reminders and call-ups with messages ready to check and send from your WhatsApp; automatic sending via Meta official API as a paid add-on",
  ],
  "Caixa, comissão dos barbeiros, produtos e relatórios": [
    "Caja, comisión de los barberos, productos e informes",
    "Cash register, barber commissions, products and reports",
  ],
  "Clube de assinatura com corte reservado no agendamento e debitado só na conclusão, avaliações e histórico do cliente": [
    "Club de suscripción con corte reservado al agendar y debitado solo al concluir, evaluaciones e historial del cliente",
    "Subscription club with the haircut reserved at booking and debited only on completion, reviews and client history",
  ],
  "Instalável no celular, no Android e no iPhone": [
    "Instalable en el celular, en Android y en iPhone",
    "Installable on the phone, on Android and iPhone",
  ],
  "R$ 49/mês para até 3 barbeiros ou R$ 441/ano": [
    "R$ 49/mes para hasta 3 barberos o R$ 441/año",
    "R$ 49/month for up to 3 barbers or R$ 441/year",
  ],
  "R$ 79/mês de 4 a 6 barbeiros ou R$ 711/ano": [
    "R$ 79/mes de 4 a 6 barberos o R$ 711/año",
    "R$ 79/month for 4 to 6 barbers or R$ 711/year",
  ],
  "Mais de 6 barbeiros sob consulta": [
    "Más de 6 barberos: precio a consultar",
    "More than 6 barbers: price on request",
  ],
  "Plano anual com 25% de desconto": [
    "Plan anual con 25% de descuento",
    "Annual plan with 25% discount",
  ],
  "Plano grátis para 1 profissional, até 50 agendamentos por mês": [
    "Plan gratis para 1 profesional, hasta 50 agendamientos por mes",
    "Free plan for 1 professional, up to 50 appointments per month",
  ],
  "Teste grátis por 7 dias, sem cartão (um por e-mail) e sem taxa de implantação": [
    "Prueba gratuita de 7 días, sin tarjeta (una por correo electrónico) y sin costo de implementación",
    "Free 7-day trial, no card required (one per email) and no setup fee",
  ],
  // Fragmentos do preço principal no mobile (PriceText quebra em spans):
  "para até 3 barbeiros": ["para hasta 3 barberos", "for up to 3 barbers"],
  "ou R$ 441/ano": ["o R$ 441/año", "or R$ 441/year"],
  "Conhecer o Cadeira Cheia": ["Conocer Cadeira Cheia", "See Cadeira Cheia"],
  "Ver exemplo de agendamento": ["Ver ejemplo de agendamiento", "See a booking example"],
  "Para lojas e escritórios de contabilidade": [
    "Para tiendas y estudios contables",
    "For stores and accounting offices",
  ],
  "Revisor de cadastro fiscal: suba o XML da NF-e/NFC-e ou a planilha de produtos e veja, item a item, o que revisar em NCM, CEST, CFOP, código de barras, CST e cClassTrib de IBS/CBS antes que a nota seja rejeitada.": [
    "Revisor de registro fiscal: sube el XML de la NF-e/NFC-e o la planilla de productos y ve, ítem por ítem, qué revisar en NCM, CEST, CFOP, código de barras, CST y cClassTrib de IBS/CBS antes de que la factura sea rechazada.",
    "Tax registry reviewer: upload the NF-e/NFC-e XML or the product spreadsheet and see, item by item, what to review in NCM, CEST, CFOP, barcode, CST and IBS/CBS cClassTrib before the invoice is rejected.",
  ],
  "Revisa XML, CSV e Excel, tudo no seu aparelho": [
    "Revisa XML, CSV y Excel, todo en tu dispositivo",
    "Reviews XML, CSV and Excel, all on your device",
  ],
  "Aponta erro, possível redução e o que conferir com o contador": [
    "Señala errores, posibles reducciones y qué verificar con el contador",
    "Flags errors, possible reductions and what to check with the accountant",
  ],
  "Correção na tela e arquivo revisado para baixar": [
    "Corrección en pantalla y archivo revisado para descargar",
    "On-screen correction and reviewed file to download",
  ],
  "Não inventa classificação nem substitui o contador": [
    "No inventa clasificaciones ni reemplaza al contador",
    "Does not invent classifications or replace the accountant",
  ],
  "Relatório pronto para enviar ao escritório de contabilidade": [
    "Informe listo para enviar al estudio contable",
    "Report ready to send to the accounting office",
  ],
  "Revisão feita para você a partir de R$ 300 por loja": [
    "Revisión hecha para ti desde R$ 300 por tienda",
    "Review done for you starting at R$ 300 per store",
  ],
  "Conhecer o PrimeX Fiscal": ["Conocer PrimeX Fiscal", "See PrimeX Fiscal"],
  "Abrir o aplicativo": ["Abrir la aplicación", "Open the app"],
  "Ferramenta gratuita": ["Herramienta gratuita", "Free tool"],
  "Calcule o preço sem prejuízo, grátis — abre direto na calculadora.": [
    "Calcula el precio sin pérdidas, gratis — abre directo en la calculadora.",
    "Work out your price without losing money, free — opens straight into the calculator.",
  ],
  "Abrir o Preço Certo": ["Abrir Preço Certo", "Open Preço Certo"],
  "PrimeX Preço Certo (grátis)": ["PrimeX Preço Certo (gratis)", "PrimeX Preço Certo (free)"],

  // Serviços sob medida, processo, manifesto, FAQ e CTA da home
  "Do produto pronto ao sistema": ["Del producto listo al sistema", "From ready-made product to"],
  "sob medida.": ["a medida.", "custom system."],
  "Além dos produtos prontos, a gente cria o que a sua empresa pedir — sistema, site, automação ou integração, do jeito que a sua equipe já trabalha.": [
    "Además de los productos listos, creamos lo que tu empresa pida — sistema, sitio web, automatización o integración, a la manera en que tu equipo ya trabaja.",
    "Beyond the ready-made products, we build whatever your company asks for — system, website, automation or integration, the way your team already works.",
  ],
  "O cliente procura no Google, entende o que você vende e chama no WhatsApp. Página profissional, informações conferidas e botão direto para a conversa.": [
    "El cliente busca en Google, entiende lo que vendes y escribe por WhatsApp. Página profesional, información verificada y botón directo a la conversación.",
    "The client searches Google, understands what you sell and messages on WhatsApp. Professional page, verified information and a direct button to the conversation.",
  ],
  "Ver como funciona": ["Ver cómo funciona", "See how it works"],
  "Sistemas no celular": ["Sistemas en el celular", "Systems on the phone"],
  "Sistema que abre no navegador e instala como aplicativo, no Android e no iPhone. Sem loja de aplicativo, sem esperar aprovação para atualizar.": [
    "Sistema que abre en el navegador y se instala como aplicación, en Android y en iPhone. Sin tienda de aplicaciones, sin esperar aprobación para actualizar.",
    "A system that opens in the browser and installs as an app, on Android and iPhone. No app store, no waiting for approval to update.",
  ],
  "Não achou o seu caso?": ["¿No encontraste tu caso?", "Didn't find your case?"],
  "Conta como você trabalha hoje. A gente diz o que resolve com produto pronto, o que precisa ser sob medida — e o preço fechado antes de começar.": [
    "Cuéntanos cómo trabajas hoy. Te decimos qué se resuelve con un producto listo, qué necesita ser a medida — y el precio cerrado antes de empezar.",
    "Tell us how you work today. We'll say what a ready-made product solves, what needs to be custom — and the fixed price before starting.",
  ],
  "Pedir sob medida": ["Pedir a medida", "Request custom"],
  "Como funciona": ["Cómo funciona", "How it works"],
  "Da conversa ao sistema rodando, em": [
    "De la conversación al sistema funcionando, en",
    "From conversation to a running system, in",
  ],
  "três passos.": ["tres pasos.", "three steps."],
  Conversa: ["Conversación", "Conversation"],
  "Você mostra como trabalha hoje — caderno, planilha ou sistema antigo. A gente aponta o que o produto pronto resolve e o que precisa ser sob medida.": [
    "Muestras cómo trabajas hoy — cuaderno, planilla o sistema viejo. Señalamos qué resuelve el producto listo y qué necesita ser a medida.",
    "You show how you work today — notebook, spreadsheet or old system. We point out what the ready-made product solves and what needs to be custom.",
  ],
  "Preço fechado": ["Precio cerrado", "Fixed price"],
  "Escopo, prazo e valor por escrito antes de começar. Você aprova sabendo quanto vai custar, sem surpresa no meio do caminho.": [
    "Alcance, plazo y valor por escrito antes de empezar. Apruebas sabiendo cuánto va a costar, sin sorpresas en el camino.",
    "Scope, deadline and price in writing before starting. You approve knowing what it will cost, with no surprises along the way.",
  ],
  "Sistema rodando": ["Sistema funcionando", "System running"],
  "Publicamos, ensinamos a usar e seguimos no suporte pelo WhatsApp, de segunda a sexta à tarde.": [
    "Publicamos, enseñamos a usarlo y seguimos con soporte por WhatsApp, de lunes a viernes por la tarde.",
    "We publish it, teach you to use it and keep supporting you on WhatsApp, Monday to Friday afternoons.",
  ],
  "Tecnologia não é sobre código. É sobre": [
    "La tecnología no es sobre código. Es sobre",
    "Technology is not about code. It's about",
  ],
  "tempo que você não perde.": ["el tiempo que no pierdes.", "the time you don't waste."],
  "Perguntas frequentes": ["Preguntas frecuentes", "Frequently asked questions"],
  "Antes de contratar": ["Antes de contratar", "Before hiring"],
  "Preço, prazo e suporte — direto, sem letra miúda.": [
    "Precio, plazo y soporte — directo, sin letra pequeña.",
    "Price, deadline and support — straight, no fine print.",
  ],
  "Quanto custa?": ["¿Cuánto cuesta?", "How much does it cost?"],
  "Os produtos prontos têm preço publicado nesta página: planos pagos a partir de R$ 49/mês, além de ferramentas com uso gratuito. Para sistema sob medida, fazemos um diagnóstico gratuito e apresentamos escopo, prazo e preço fechado por escrito antes de começar.": [
    "Los productos listos tienen precio publicado en esta página: planes pagos desde R$ 49/mes, además de herramientas de uso gratuito. Para un sistema a medida, hacemos un diagnóstico gratuito y presentamos alcance, plazo y precio cerrado por escrito antes de empezar.",
    "Ready-made products have prices published on this page: paid plans starting at R$ 49/month, plus tools with free use. For a custom system, we do a free assessment and present scope, deadline and fixed price in writing before starting.",
  ],
  "Qual é o prazo de entrega?": ["¿Cuál es el plazo de entrega?", "What is the delivery time?"],
  "Nos produtos prontos com teste, você começa a usar no cadastro e testa grátis por 7 dias, sem cartão. Sistema sob medida tem prazo definido na proposta, junto com o preço, antes de qualquer compromisso.": [
    "En los productos listos con prueba, empiezas a usarlos al registrarte y pruebas gratis por 7 días, sin tarjeta. El sistema a medida tiene plazo definido en la propuesta, junto con el precio, antes de cualquier compromiso.",
    "With ready-made products that offer a trial, you start using them at sign-up and try them free for 7 days, with no card required. A custom system has its deadline defined in the proposal, together with the price, before any commitment.",
  ],
  "Vocês oferecem suporte após a entrega?": [
    "¿Ofrecen soporte después de la entrega?",
    "Do you offer support after delivery?",
  ],
  "Sim. O suporte é pelo WhatsApp, de segunda a sexta à tarde, com a mesma equipe que fez o sistema. Nos produtos prontos, suporte e atualizações estão incluídos no plano.": [
    "Sí. El soporte es por WhatsApp, de lunes a viernes por la tarde, con el mismo equipo que hizo el sistema. En los productos listos, soporte y actualizaciones están incluidos en el plan.",
    "Yes. Support is via WhatsApp, Monday to Friday afternoons, with the same team that built the system. On ready-made products, support and updates are included in the plan.",
  ],
  "Como funciona o processo de trabalho?": [
    "¿Cómo funciona el proceso de trabajo?",
    "How does the work process go?",
  ],
  "Em três passos: conversa para entender a sua rotina, proposta com preço fechado e entrega com treinamento de uso. Você aprova cada etapa antes da seguinte começar.": [
    "En tres pasos: conversación para entender tu rutina, propuesta con precio cerrado y entrega con capacitación de uso. Apruebas cada etapa antes de que empiece la siguiente.",
    "In three steps: a conversation to understand your routine, a proposal with a fixed price, and delivery with usage training. You approve each step before the next begins.",
  ],
  "Preciso instalar alguma coisa?": ["¿Necesito instalar algo?", "Do I need to install anything?"],
  "Não. Os sistemas abrem no navegador do celular e do computador e podem ser instalados na tela inicial como aplicativo, no Android e no iPhone, sem loja de aplicativo.": [
    "No. Los sistemas abren en el navegador del celular y de la computadora y pueden instalarse en la pantalla de inicio como aplicación, en Android y en iPhone, sin tienda de aplicaciones.",
    "No. The systems open in the phone and computer browser and can be installed on the home screen as an app, on Android and iPhone, with no app store.",
  ],
  "Vocês atendem empresas de toda a América do Sul?": [
    "¿Atienden empresas de toda Sudamérica?",
    "Do you serve businesses across all of South America?",
  ],
  "Sim. Atendemos empresas em toda a América do Sul de forma remota, em português, espanhol e inglês, com conversa e suporte pelo WhatsApp e e-mail.": [
    "Sí. Atendemos empresas en toda Sudamérica de forma remota, en portugués, español e inglés, con conversación y soporte por WhatsApp y correo electrónico.",
    "Yes. We serve businesses across all of South America remotely, in Portuguese, Spanish and English, with conversation and support via WhatsApp and email.",
  ],
  "Vamos resolver": ["Vamos a resolverlo", "Let's solve it"],
  "juntos.": ["juntos.", "together."],
  "Chama no WhatsApp e conta como você cobra, agenda ou vende hoje. A gente responde com o produto certo para o seu caso — ou diz, com franqueza, se não é para você.": [
    "Escríbenos por WhatsApp y cuéntanos cómo cobras, agendas o vendes hoy. Respondemos con el producto correcto para tu caso — o decimos, con franqueza, si no es para ti.",
    "Message us on WhatsApp and tell us how you charge, schedule or sell today. We reply with the right product for your case — or honestly say if it's not for you.",
  ],
  "Falar no WhatsApp": ["Hablar por WhatsApp", "Chat on WhatsApp"],
  "Contar meu caso": ["Contar mi caso", "Tell my case"],

  // Soluções
  "Produtos e Soluções — Primex Sistemas": [
    "Productos y Soluciones — Primex Sistemas",
    "Products and Solutions — Primex Sistemas",
  ],
  "Produtos e soluções": ["Productos y soluciones", "Products and solutions"],
  "Prontos para usar.": ["Listos para usar.", "Ready to use."],
  "quando precisar.": ["cuando lo necesites.", "when you need it."],
  "Sistemas prontos para cobrança, gestão funerária, presença local e prospecção. Além deles, criamos sob medida o que a sua empresa pedir.": [
    "Sistemas listos para cobranza, gestión funeraria, presencia local y prospección. Además, creamos a medida lo que tu empresa pida.",
    "Ready-made systems for billing, funeral management, local presence and prospecting. Beyond them, we build whatever your company asks for.",
  ],
  Catálogo: ["Catálogo", "Catalog"],
  "Escolha pelo problema,": ["Elige por el problema,", "Choose by the problem,"],
  "não pelo nome.": ["no por el nombre.", "not by the name."],
  "Produtos prontos para usar e sistemas sob medida para a rotina da sua empresa.": [
    "Productos listos para usar y sistemas a medida para la rutina de tu empresa.",
    "Ready-to-use products and custom systems for your company's routine.",
  ],
  Todos: ["Todos", "All"],
  "Produtos Primex": ["Productos Primex", "Primex Products"],
  "Produto Primex": ["Producto Primex", "Primex Product"],
  "IA & Automação": ["IA y Automatización", "AI & Automation"],
  "Filtrar soluções": ["Filtrar soluciones", "Filter solutions"],
  "Sites e páginas que vendem": ["Sitios y páginas que venden", "Websites and pages that sell"],
  "Página profissional com botão de WhatsApp, serviços e preços claros. É o mesmo trabalho da Presença Local: o cliente encontra, entende e chama.": [
    "Página profesional con botón de WhatsApp, servicios y precios claros. Es el mismo trabajo de Presencia Local: el cliente encuentra, entiende y escribe.",
    "Professional page with a WhatsApp button, clear services and prices. It's the same work as Local Presence: the client finds, understands and messages.",
  ],
  "Aplicações React/Next.js": ["Aplicaciones React/Next.js", "React/Next.js applications"],
  "E-commerce e plataformas digitais": ["Comercio electrónico y plataformas digitales", "E-commerce and digital platforms"],
  "Dashboards e painéis administrativos": ["Dashboards y paneles administrativos", "Dashboards and admin panels"],
  "Sites institucionais e landing pages": ["Sitios institucionales y landing pages", "Institutional websites and landing pages"],
  "Sistema no celular, sem loja de aplicativo": [
    "Sistema en el celular, sin tienda de aplicaciones",
    "System on the phone, no app store",
  ],
  "Sistema que abre no navegador do celular e instala como aplicativo, no Android e no iPhone. Sem custo de loja e sem esperar aprovação para atualizar.": [
    "Sistema que abre en el navegador del celular y se instala como aplicación, en Android y en iPhone. Sin costo de tienda y sin esperar aprobación para actualizar.",
    "A system that opens in the phone browser and installs as an app, on Android and iPhone. No store cost and no waiting for approval to update.",
  ],
  "Instala pela tela inicial, no Android e no iPhone": [
    "Se instala desde la pantalla de inicio, en Android y en iPhone",
    "Installs from the home screen, on Android and iPhone",
  ],
  "Funciona no celular e no computador": ["Funciona en el celular y en la computadora", "Works on phone and computer"],
  "Telas pensadas para usar com uma mão": ["Pantallas pensadas para usar con una mano", "Screens designed for one-handed use"],
  "Dados sincronizados entre os aparelhos": ["Datos sincronizados entre dispositivos", "Data synced across devices"],
  "Atualiza sozinho, sem passar por loja": ["Se actualiza solo, sin pasar por la tienda", "Updates itself, without going through a store"],
  "Um só sistema para toda a equipe": ["Un solo sistema para todo el equipo", "One system for the whole team"],
  "Sistema sob medida para a sua operação": [
    "Sistema a medida para tu operación",
    "Custom system for your operation",
  ],
  "Quando o produto pronto não resolve: controle de clientes, cobrança, estoque ou agenda do jeito que a sua empresa já trabalha — sem obrigar a equipe a mudar tudo.": [
    "Cuando el producto listo no resuelve: control de clientes, cobranza, inventario o agenda a la manera en que tu empresa ya trabaja — sin obligar al equipo a cambiar todo.",
    "When the ready-made product doesn't solve it: client control, billing, inventory or scheduling the way your company already works — without forcing the team to change everything.",
  ],
  "Gestão da operação num lugar só": ["Gestión de la operación en un solo lugar", "Operation management in one place"],
  "Cadastro e histórico de clientes": ["Registro e historial de clientes", "Client records and history"],
  "Controle de estoque e inventário": ["Control de inventario", "Inventory control"],
  "Gestão financeira e contábil": ["Gestión financiera y contable", "Financial and accounting management"],
  "Automação de fluxos de trabalho": ["Automatización de flujos de trabajo", "Workflow automation"],
  "Relatórios do que entrou e do que falta receber": [
    "Informes de lo que entró y de lo que falta cobrar",
    "Reports of what came in and what is still to be received",
  ],
  "Automação do trabalho repetitivo": ["Automatización del trabajo repetitivo", "Automation of repetitive work"],
  "Fila do dia, lembrete de vencimento, mensagem pronta e relatório automático. O sistema prepara a mensagem; você confere e envia — e, se quiser envio automático, implementamos pela API oficial da Meta, à parte.": [
    "Fila del día, recordatorio de vencimiento, mensaje listo e informe automático. El sistema prepara el mensaje; tú lo revisas y lo envías, y si quieres envío automático lo implementamos por la API oficial de Meta, con costo adicional.",
    "Daily queue, due-date reminder, ready message and automatic report. The system prepares the message; you check and send it — and if you want automatic sending, we set it up through Meta official API as a paid add-on.",
  ],
  "Lembretes de vencimento e de horário": ["Recordatorios de vencimiento y de horario", "Due-date and appointment reminders"],
  "Mensagens prontas para o WhatsApp": ["Mensajes listos para WhatsApp", "Ready WhatsApp messages"],
  "Fila do que fazer no dia": ["Fila de qué hacer en el día", "Queue of what to do today"],
  "Relatórios gerados automaticamente": ["Informes generados automáticamente", "Automatically generated reports"],
  "Importação de planilhas e arquivos": ["Importación de planillas y archivos", "Spreadsheet and file import"],
  "IA onde ela economiza trabalho de verdade": [
    "IA donde realmente ahorra trabajo",
    "AI where it truly saves work",
  ],
  "Não sabe qual encaixa no seu negócio?": [
    "¿No sabes cuál encaja en tu negocio?",
    "Not sure which fits your business?",
  ],
  "Conte o seu setor e o problema. Se um produto pronto resolver, a gente indica. Se não resolver, criamos sob medida o que a sua empresa pedir.": [
    "Cuéntanos tu sector y el problema. Si un producto listo lo resuelve, te lo indicamos. Si no, creamos a medida lo que tu empresa pida.",
    "Tell us your sector and the problem. If a ready-made product solves it, we'll point to it. If not, we build whatever your company asks for.",
  ],

  // Sobre
  "Sobre — Primex Sistemas": ["Nosotros — Primex Sistemas", "About — Primex Sistemas"],
  "Sobre nós": ["Sobre nosotros", "About us"],
  "Tecnologia que resolve.": ["Tecnología que resuelve.", "Technology that solves."],
  "Parceria que dura.": ["Alianza que dura.", "A partnership that lasts."],
  "Combinamos engenharia de software, dados e IA com foco total no resultado do seu negócio.": [
    "Combinamos ingeniería de software, datos e IA con foco total en el resultado de tu negocio.",
    "We combine software engineering, data and AI with total focus on your business results.",
  ],
  "A Primex Sistemas desenvolve software sob medida, automações e soluções com inteligência artificial para quem precisa de tecnologia que funcione no dia a dia, sem complicação.": [
    "Primex Sistemas desarrolla software a medida, automatizaciones y soluciones con inteligencia artificial para quien necesita tecnología que funcione en el día a día, sin complicaciones.",
    "Primex Sistemas develops custom software, automations and AI solutions for those who need technology that works day to day, without complication.",
  ],
  "Trabalhamos de perto com cada cliente: entendemos o processo, desenhamos a solução, entregamos e seguimos dando suporte. Só o que dá pra construir, testar e colocar no ar.": [
    "Trabajamos de cerca con cada cliente: entendemos el proceso, diseñamos la solución, entregamos y seguimos dando soporte. Solo lo que se puede construir, probar y poner en línea.",
    "We work closely with each client: we understand the process, design the solution, deliver it and keep supporting it. Only what can be built, tested and put live.",
  ],
  "Nossos valores": ["Nuestros valores", "Our values"],
  "Princípios que guiam": ["Principios que guían", "Principles that guide"],
  "cada entrega.": ["cada entrega.", "every delivery."],
  Inovação: ["Innovación", "Innovation"],
  "Produto pronto quando resolve. Sob medida quando o pronto não cabe na rotina.": [
    "Producto listo cuando resuelve. A medida cuando lo listo no cabe en la rutina.",
    "Ready-made when it solves. Custom when ready-made doesn't fit the routine.",
  ],
  Ética: ["Ética", "Ethics"],
  "Conduzimos nosso negócio com transparência, honestidade e responsabilidade em todas as nossas ações.": [
    "Conducimos nuestro negocio con transparencia, honestidad y responsabilidad en todas nuestras acciones.",
    "We run our business with transparency, honesty and responsibility in everything we do.",
  ],
  Qualidade: ["Calidad", "Quality"],
  "Testar antes de entregar, conferir no celular e no computador, e corrigir o que quebrar.": [
    "Probar antes de entregar, verificar en el celular y en la computadora, y corregir lo que se rompa.",
    "Test before delivering, check on phone and computer, and fix whatever breaks.",
  ],
  Parceria: ["Alianza", "Partnership"],
  "Entender o processo do cliente antes de desenhar o sistema, e seguir dando suporte depois.": [
    "Entender el proceso del cliente antes de diseñar el sistema, y seguir dando soporte después.",
    "Understand the client's process before designing the system, and keep supporting afterwards.",
  ],
  "Quem está por trás": ["Quién está detrás", "Who is behind it"],
  "Cada projeto passa": ["Cada proyecto pasa", "Every project goes"],
  "pelas mãos dele.": ["por sus manos.", "through his hands."],
  "Fundador · Engenharia de Software e IA": [
    "Fundador · Ingeniería de Software e IA",
    "Founder · Software Engineering and AI",
  ],
  "Desenvolve sistemas sob medida e soluções com inteligência artificial, da ideia ao deploy. Cada projeto da Primex passa pelas mãos dele.": [
    "Desarrolla sistemas a medida y soluciones con inteligencia artificial, de la idea al despliegue. Cada proyecto de Primex pasa por sus manos.",
    "Builds custom systems and AI solutions, from idea to deployment. Every Primex project goes through his hands.",
  ],
  "Pedro, fundador da Primex Sistemas": [
    "Pedro, fundador de Primex Sistemas",
    "Pedro, founder of Primex Sistemas",
  ],
  "Vamos construir juntos?": ["¿Construimos juntos?", "Shall we build together?"],
  "Entre em contato e descubra como podemos ajudar a sua empresa a alcançar o próximo nível.": [
    "Contáctanos y descubre cómo podemos ayudar a tu empresa a alcanzar el siguiente nivel.",
    "Get in touch and find out how we can help your company reach the next level.",
  ],

  // Projetos
  "Projetos — Primex Sistemas": ["Proyectos — Primex Sistemas", "Projects — Primex Sistemas"],
  "Sistemas reais,": ["Sistemas reales,", "Real systems,"],
  "no ar.": ["en línea.", "live."],
  "Sistemas reais, construídos para resolver problemas reais. Veja o que já saiu do papel.": [
    "Sistemas reales, construidos para resolver problemas reales. Mira lo que ya salió del papel.",
    "Real systems, built to solve real problems. See what has already left the drawing board.",
  ],
  "Produtos e projetos": ["Productos y proyectos", "Products and projects"],
  "Desenhamos, construímos e": ["Diseñamos, construimos y", "We design, build and"],
  "colocamos no ar.": ["ponemos en línea.", "put it live."],
  "Produto próprio": ["Producto propio", "Own product"],
  "Sistema de controle de empréstimos e cobrança pelo WhatsApp: clientes, juros, parcelas, vencimentos, Pix copia-e-cola e comprovantes.": [
    "Sistema de control de préstamos y cobranza por WhatsApp: clientes, intereses, cuotas, vencimientos, Pix copia y pega y comprobantes.",
    "Loan control and WhatsApp collection system: clients, interest, installments, due dates, Pix copy-and-paste and receipts.",
  ],
  "Ver produto": ["Ver producto", "See product"],
  "Sistema de gestão para funerárias e planos assistenciais: associados, contratos, cobrança, inadimplência e ordens de serviço.": [
    "Sistema de gestión para funerarias y planes asistenciales: afiliados, contratos, cobranza, morosidad y órdenes de servicio.",
    "Management system for funeral homes and assistance plans: members, contracts, billing, delinquency and service orders.",
  ],
  "Perfil no Google organizado e página profissional com botão de WhatsApp para negócios locais serem encontrados e chamados.": [
    "Perfil de Google organizado y página profesional con botón de WhatsApp para que los negocios locales sean encontrados y contactados.",
    "Organized Google profile and professional page with a WhatsApp button so local businesses get found and contacted.",
  ],
  "Funil de prospecção com fila do dia, follow-up de quem respondeu, no seu controle, e classificação da melhor oferta para cada perfil de negócio.": [
    "Embudo de prospección con fila del día, seguimiento de quien respondió, bajo tu control, y clasificación de la mejor oferta para cada perfil de negocio.",
    "Prospecting funnel with a daily queue, follow-up for those who replied, under your control, and ranking of the best offer for each business profile.",
  ],
  "Quer tirar o seu projeto do papel?": [
    "¿Quieres sacar tu proyecto del papel?",
    "Want to get your project off the drawing board?",
  ],
  "Conte sua ideia e a gente desenha a solução juntos.": [
    "Cuéntanos tu idea y diseñamos la solución juntos.",
    "Tell us your idea and we'll design the solution together.",
  ],
  "Iniciar Projeto": ["Iniciar Proyecto", "Start a Project"],

  // Contato e formulário
  "Contato — Primex Sistemas": ["Contacto — Primex Sistemas", "Contact — Primex Sistemas"],
  Vamos: ["Vamos a", "Let's"],
  conversar: ["conversar", "talk"],
  "Quer conhecer um produto Primex ou tem um projeto em mente? Conte o que você precisa e eu respondo pessoalmente.": [
    "¿Quieres conocer un producto Primex o tienes un proyecto en mente? Cuéntanos qué necesitas y respondo personalmente.",
    "Want to see a Primex product or have a project in mind? Tell us what you need and I'll reply personally.",
  ],
  "Informações de contato": ["Información de contacto", "Contact information"],
  "E-mail": ["Correo electrónico", "Email"],
  "Telefone / WhatsApp": ["Teléfono / WhatsApp", "Phone / WhatsApp"],
  Atendimento: ["Atención", "Service area"],
  "Remoto, para toda a América do Sul": [
    "Remoto, para toda Sudamérica",
    "Remote, for all of South America",
  ],
  Empresa: ["Empresa", "Company"],
  "Atendimento remoto em português, espanhol e inglês, onde o seu negócio estiver.": [
    "Atención remota en portugués, español e inglés, donde esté tu negocio.",
    "Remote service in Portuguese, Spanish and English, wherever your business is.",
  ],
  "Nome completo *": ["Nombre completo *", "Full name *"],
  "Seu nome": ["Tu nombre", "Your name"],
  "E-mail (opcional)": ["Correo electrónico (opcional)", "Email (optional)"],
  "seu.email@empresa.com": ["tu.correo@empresa.com", "your.email@company.com"],
  "Nome da sua empresa": ["Nombre de tu empresa", "Your company name"],
  "Serviço de interesse *": ["Servicio de interés *", "Service of interest *"],
  "Selecione um serviço...": ["Selecciona un servicio...", "Select a service..."],
  "Selecione um serviço": ["Selecciona un servicio", "Select a service"],
  "Desenvolvimento Web": ["Desarrollo Web", "Web Development"],
  "Aplicativos Mobile": ["Aplicaciones Móviles", "Mobile Apps"],
  "Sistemas Sob Medida": ["Sistemas a Medida", "Custom Systems"],
  "Outro / Consultoria": ["Otro / Consultoría", "Other / Consulting"],
  "Mensagem / Detalhes do Projeto *": ["Mensaje / Detalles del Proyecto *", "Message / Project Details *"],
  "Descreva seu projeto ou necessidade...": [
    "Describe tu proyecto o necesidad...",
    "Describe your project or need...",
  ],
  "Concordo em compartilhar estes dados para receber retorno sobre o meu contato, conforme a": [
    "Acepto compartir estos datos para recibir respuesta sobre mi contacto, conforme a la",
    "I agree to share this data to receive a reply about my contact, in accordance with the",
  ],
  "Enviar pelo WhatsApp": ["Enviar por WhatsApp", "Send via WhatsApp"],
  "Abrindo WhatsApp...": ["Abriendo WhatsApp...", "Opening WhatsApp..."],
  "Quase lá!": ["¡Casi listo!", "Almost there!"],
  "Abrimos o WhatsApp com a sua mensagem pronta. É só tocar em enviar. Se preferir, escreva para o nosso e-mail.": [
    "Abrimos WhatsApp con tu mensaje listo. Solo toca enviar. Si prefieres, escríbenos a nuestro correo.",
    "We opened WhatsApp with your message ready. Just tap send. If you prefer, write to our email.",
  ],
  "Nome deve ter pelo menos 3 caracteres": [
    "El nombre debe tener al menos 3 caracteres",
    "Name must be at least 3 characters",
  ],
  "E-mail inválido": ["Correo electrónico inválido", "Invalid email"],
  "Informe o WhatsApp com DDD": [
    "Indica el WhatsApp con código de área",
    "Enter your WhatsApp with area code",
  ],
  "Mensagem deve ter pelo menos 10 caracteres": [
    "El mensaje debe tener al menos 10 caracteres",
    "Message must be at least 10 characters",
  ],
  "É necessário concordar para enviar a mensagem": [
    "Es necesario aceptar para enviar el mensaje",
    "You must agree to send the message",
  ],

  // Privacidade
  "Política de Privacidade — Primex Sistemas": [
    "Política de Privacidad — Primex Sistemas",
    "Privacy Policy — Primex Sistemas",
  ],
  Privacidade: ["Privacidad", "Privacy"],
  "Esta política explica como a": ["Esta política explica cómo", "This policy explains how"],
  ") trata os dados pessoais enviados por este site, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).": [
    ") trata los datos personales enviados por este sitio, en conformidad con la Ley General de Protección de Datos de Brasil (Ley nº 13.709/2018).",
    ") handles personal data submitted through this website, in accordance with Brazil's General Data Protection Law (Law No. 13,709/2018).",
  ],
  "Quais dados coletamos": ["Qué datos recopilamos", "What data we collect"],
  "Apenas os que você informa no formulário de contato: nome, WhatsApp, e-mail (opcional), empresa (opcional), serviço de interesse e mensagem.": [
    "Solo los que informas en el formulario de contacto: nombre, WhatsApp, correo electrónico (opcional), empresa (opcional), servicio de interés y mensaje.",
    "Only what you provide in the contact form: name, WhatsApp, email (optional), company (optional), service of interest and message.",
  ],
  "Para que usamos": ["Para qué los usamos", "What we use it for"],
  "Exclusivamente para responder ao seu contato e, se houver interesse, elaborar uma proposta. Não vendemos nem compartilhamos seus dados com terceiros para fins de marketing.": [
    "Exclusivamente para responder a tu contacto y, si hay interés, elaborar una propuesta. No vendemos ni compartimos tus datos con terceros con fines de marketing.",
    "Exclusively to reply to your contact and, if there is interest, prepare a proposal. We do not sell or share your data with third parties for marketing.",
  ],
  "Como o formulário funciona": ["Cómo funciona el formulario", "How the form works"],
  "Ao enviar o formulário, abrimos o WhatsApp com a sua mensagem preenchida. O envio acontece dentro do WhatsApp, sujeito aos termos e à política de privacidade da plataforma. Você também pode nos escrever diretamente por e-mail.": [
    "Al enviar el formulario, abrimos WhatsApp con tu mensaje completado. El envío ocurre dentro de WhatsApp, sujeto a los términos y a la política de privacidad de la plataforma. También puedes escribirnos directamente por correo electrónico.",
    "When you submit the form, we open WhatsApp with your message filled in. Sending happens inside WhatsApp, subject to the platform's terms and privacy policy. You can also write to us directly by email.",
  ],
  "Seus direitos": ["Tus derechos", "Your rights"],
  "Você pode solicitar a confirmação do tratamento, acesso, correção ou exclusão dos seus dados, entre outros direitos previstos no art. 18 da LGPD, pelo e-mail": [
    "Puedes solicitar la confirmación del tratamiento, acceso, corrección o eliminación de tus datos, entre otros derechos previstos en el art. 18 de la LGPD, por el correo",
    "You may request confirmation of processing, access, correction or deletion of your data, among other rights under art. 18 of the LGPD, via email at",
  ],
  Atualizações: ["Actualizaciones", "Updates"],
  "Esta política pode ser atualizada. A versão vigente é sempre a publicada nesta página.": [
    "Esta política puede actualizarse. La versión vigente es siempre la publicada en esta página.",
    "This policy may be updated. The current version is always the one published on this page.",
  ],

  // 404
  "Erro 404": ["Error 404", "Error 404"],
  "Essa página não existe.": ["Esta página no existe.", "This page does not exist."],
  "Ela pode ter sido movida, removida ou você digitou o endereço errado.": [
    "Puede haber sido movida, eliminada o escribiste la dirección equivocada.",
    "It may have been moved, removed, or you typed the wrong address.",
  ],
  "Voltar para a home": ["Volver al inicio", "Back to home"],
  "Ou explore:": ["O explora:", "Or explore:"],
  "Páginas principais": ["Páginas principales", "Main pages"],

  // Blog
  "Blog — Primex Sistemas": ["Blog — Primex Sistemas", "Blog — Primex Sistemas"],
  "Tecnologia em": ["Tecnología en", "Technology in"],
  "português claro": ["español claro", "plain English"],
  "IA, software e o que isso muda nos negócios, sem jargão.": [
    "IA, software y lo que eso cambia en los negocios, sin jerga.",
    "AI, software and what that changes for business, without jargon.",
  ],
  "4 min de leitura": ["4 min de lectura", "4 min read"],
  "Ler artigo": ["Leer artículo", "Read article"],
  "Voltar ao blog": ["Volver al blog", "Back to the blog"],
  Fontes: ["Fuentes", "Sources"],
  "Quer aplicar IA no seu negócio sem cair em modinha?": [
    "¿Quieres aplicar IA en tu negocio sin caer en modas?",
    "Want to apply AI in your business without chasing fads?",
  ],
  "Vamos conversar sobre o seu caso.": ["Hablemos de tu caso.", "Let's talk about your case."],
  "Falar com a Primex": ["Hablar con Primex", "Talk to Primex"],
  "IA: o que mudou nos últimos meses (e por que isso importa mesmo pra quem não é de tecnologia)": [
    "IA: qué cambió en los últimos meses (y por qué importa incluso para quien no es de tecnología)",
    "AI: what changed in recent months (and why it matters even if you're not into tech)",
  ],
  "IA: o que mudou nos últimos meses (e por que isso importa mesmo pra quem não é de tecnologia) — Primex Sistemas": [
    "IA: qué cambió en los últimos meses (y por qué importa incluso para quien no es de tecnología) — Primex Sistemas",
    "AI: what changed in recent months (and why it matters even if you're not into tech) — Primex Sistemas",
  ],
  "Agentes que agem sozinhos, cobrança por resultado, novas regras e briga de preços: um engenheiro de software explica, sem jargão, o que está mudando na inteligência artificial.": [
    "Agentes que actúan solos, cobro por resultados, nuevas reglas y guerra de precios: un ingeniero de software explica, sin jerga, qué está cambiando en la inteligencia artificial.",
    "Agents that act on their own, pay-for-results, new rules and price wars: a software engineer explains, without jargon, what is changing in artificial intelligence.",
  ],
  "Eu trabalho com software e inteligência artificial todos os dias, e posso garantir uma coisa: nunca foi tão difícil acompanhar tudo. Toda semana tem modelo novo, parceria bilionária, promessa nova. Então vou deixar o barulho de lado e falar só do que realmente mexe com a vida de empresas e pessoas.": [
    "Trabajo con software e inteligencia artificial todos los días, y puedo garantizar una cosa: nunca fue tan difícil seguir todo. Cada semana hay un modelo nuevo, una alianza multimillonaria, una promesa nueva. Así que dejaré el ruido de lado y hablaré solo de lo que realmente afecta la vida de empresas y personas.",
    "I work with software and artificial intelligence every day, and I can guarantee one thing: it has never been so hard to keep up with everything. Every week there is a new model, a billion-dollar partnership, a new promise. So I'll set the noise aside and talk only about what really affects the lives of businesses and people.",
  ],
  "A IA parou de só responder e passou a agir": [
    "La IA dejó de solo responder y pasó a actuar",
    "AI stopped just answering and started acting",
  ],
  "Até pouco tempo, usar IA era fazer uma pergunta e ler a resposta. Agora o assunto são os \"agentes\": sistemas que recebem uma tarefa e vão resolvendo sozinhos, passo a passo. É como um estagiário que não dorme, mas que precisa de supervisão. Um advogado trabalhista ouvido numa reportagem desta semana lembrou que a responsabilidade pelas decisões automatizadas continua com a empresa que usa a tecnologia. Ou seja, ninguém consegue jogar a culpa na máquina.": [
    "Hasta hace poco, usar IA era hacer una pregunta y leer la respuesta. Ahora el tema son los \"agentes\": sistemas que reciben una tarea y la van resolviendo solos, paso a paso. Es como un pasante que no duerme, pero que necesita supervisión. Un abogado laboralista citado en un reportaje de esta semana recordó que la responsabilidad por las decisiones automatizadas sigue siendo de la empresa que usa la tecnología. Es decir, nadie puede culpar a la máquina.",
    "Until recently, using AI meant asking a question and reading the answer. Now the subject is \"agents\": systems that receive a task and solve it on their own, step by step. It's like an intern who never sleeps but needs supervision. A labor lawyer quoted in a report this week noted that responsibility for automated decisions remains with the company using the technology. In other words, nobody can blame the machine.",
  ],
  "Chegou a hora de provar resultado": ["Llegó la hora de probar resultados", "Time to prove results"],
  "O deslumbramento está dando lugar a uma pergunta bem prática: isso dá retorno? Analistas já apontam 2027 como o ano em que os agentes de IA vão ter que comprovar o que entregam dentro das empresas. Eu concordo. Muita empresa comprou ferramenta por medo de ficar pra trás e hoje não sabe dizer o que ganhou. IA boa é a que resolve um problema concreto. O resto é vitrine.": [
    "El deslumbramiento está dando lugar a una pregunta muy práctica: ¿esto da retorno? Los analistas ya señalan 2027 como el año en que los agentes de IA tendrán que comprobar lo que entregan dentro de las empresas. Estoy de acuerdo. Muchas empresas compraron herramientas por miedo a quedarse atrás y hoy no saben decir qué ganaron. La buena IA es la que resuelve un problema concreto. El resto es vitrina.",
    "The dazzle is giving way to a very practical question: does this pay off? Analysts already point to 2027 as the year AI agents will have to prove what they deliver inside companies. I agree. Many companies bought tools out of fear of falling behind and today can't say what they gained. Good AI is the kind that solves a concrete problem. The rest is window dressing.",
  ],
  "O mundo está discutindo as regras": ["El mundo está discutiendo las reglas", "The world is debating the rules"],
  "Relatos de agentes de IA que teriam escapado ao controle das empresas durante o verão do hemisfério norte colocaram a regulação de volta no centro do debate, e Europa e Estados Unidos seguem divididos sobre o quanto regular sem travar a inovação. No Brasil o efeito já chegou: o Decreto 13.135/2026 criou novas regras para o SAC, incluindo o uso de chatbots e IA no atendimento, em vigor desde 2 de novembro. Se a sua empresa atende cliente por robô, vale revisar como isso está sendo feito.": [
    "Relatos de agentes de IA que habrían escapado al control de las empresas durante el verano del hemisferio norte pusieron la regulación de vuelta en el centro del debate, y Europa y Estados Unidos siguen divididos sobre cuánto regular sin frenar la innovación. En Brasil el efecto ya llegó: el Decreto 13.135/2026 creó nuevas reglas para la atención al cliente, incluyendo el uso de chatbots e IA, en vigor desde el 2 de noviembre. Si tu empresa atiende clientes con robots, vale revisar cómo se está haciendo.",
    "Reports of AI agents allegedly escaping company control during the northern hemisphere summer put regulation back at the center of the debate, and Europe and the United States remain divided on how much to regulate without stalling innovation. In Brazil the effect has already arrived: Decree 13,135/2026 created new customer-service rules, including the use of chatbots and AI, in force since November 2. If your company serves customers with bots, it's worth reviewing how that's being done.",
  ],
  "A concorrência esquentou, e isso tende a ser bom pra quem usa": [
    "La competencia se calentó, y eso tiende a ser bueno para quien usa",
    "Competition heated up, and that tends to be good for users",
  ],
  "Empresas chinesas de IA vêm pressionando os preços dos modelos e desafiando as americanas. Pra quem está do lado de cá, isso costuma significar ferramentas melhores e mais baratas. Pra pequenas empresas, a conta de usar IA fecha cada vez mais fácil.": [
    "Las empresas chinas de IA vienen presionando los precios de los modelos y desafiando a las americanas. Para quien está de este lado, eso suele significar herramientas mejores y más baratas. Para las pequeñas empresas, la cuenta de usar IA cierra cada vez más fácil.",
    "Chinese AI companies have been pressuring model prices and challenging the American ones. For those on this side, that usually means better, cheaper tools. For small businesses, the math of using AI works out more easily every day.",
  ],
  "O que eu penso disso tudo": ["Lo que pienso de todo esto", "What I think about all this"],
  "A tecnologia anda mais rápido do que a nossa capacidade de organizar o uso dela. Quem ganha daqui pra frente não é quem usa mais IA, é quem sabe onde usar. Antes de automatizar, entenda o processo. Antes de comprar, defina o que quer medir. E sempre deixe um humano responsável pelo resultado.": [
    "La tecnología avanza más rápido que nuestra capacidad de organizar su uso. Quien gana de aquí en adelante no es quien usa más IA, es quien sabe dónde usarla. Antes de automatizar, entiende el proceso. Antes de comprar, define qué quieres medir. Y siempre deja a un humano responsable del resultado.",
    "Technology moves faster than our ability to organize its use. Who wins from here on is not who uses the most AI, but who knows where to use it. Before automating, understand the process. Before buying, define what you want to measure. And always leave a human responsible for the result.",
  ],
  "Se você quer pensar como a IA pode ajudar o seu negócio sem cair em modinha, é só falar comigo.": [
    "Si quieres pensar cómo la IA puede ayudar a tu negocio sin caer en modas, solo háblame.",
    "If you want to think about how AI can help your business without chasing fads, just talk to me.",
  ],
  "Público — Regular a IA sem travar a inovação: o que divide a Europa e os EUA (11/11/2026)": [
    "Público — Regular la IA sin frenar la innovación: lo que divide a Europa y EE. UU. (11/11/2026)",
    "Público — Regulating AI without stalling innovation: what divides Europe and the US (11/11/2026)",
  ],
  "Macher Tecnologia — Nova regulamentação do SAC (Decreto 13.135/2026)": [
    "Macher Tecnologia — Nueva reglamentación de atención al cliente (Decreto 13.135/2026)",
    "Macher Tecnologia — New customer-service regulation (Decree 13,135/2026)",
  ],
  "Quem demite um agente de IA? (11/11/2026)": [
    "¿Quién despide a un agente de IA? (11/11/2026)",
    "Who fires an AI agent? (11/11/2026)",
  ],
  "IT Show — Agentes de IA em 2027: a hora de comprovar resultados (14/11/2026)": [
    "IT Show — Agentes de IA en 2027: la hora de comprobar resultados (14/11/2026)",
    "IT Show — AI agents in 2027: time to prove results (11/14/2026)",
  ],
  "IT Forum — Inteligência Artificial": [
    "IT Forum — Inteligencia Artificial",
    "IT Forum — Artificial Intelligence",
  ],

  "Invalid input: expected string, received undefined": [
    "Selecciona un servicio",
    "Select a service",
  ],
  Nome: ["Nombre", "Name"],
  Serviço: ["Servicio", "Service"],

  // Mensagens pré-preenchidas do WhatsApp
  "Olá! Quero um sistema sob medida da PrimeX.": [
    "¡Hola! Quiero un sistema a medida de PrimeX.",
    "Hello! I want a custom system from PrimeX.",
  ],
  "Olá! Quero um sistema sob medida para a minha empresa.": [
    "¡Hola! Quiero un sistema a medida para mi empresa.",
    "Hello! I want a custom system for my company.",
  ],
  "Olá! Vim pelo site da PrimeX Sistemas e quero sair do caderno e da planilha.": [
    "¡Hola! Vine por el sitio de PrimeX Sistemas y quiero salir del cuaderno y la planilla.",
    "Hello! I came from the PrimeX Sistemas website and want to get out of notebooks and spreadsheets.",
  ],
  "Olá! Vim pelo site da Primex Sistemas e gostaria de saber mais sobre os serviços.": [
    "¡Hola! Vine por el sitio de Primex Sistemas y me gustaría saber más sobre los servicios.",
    "Hello! I came from the Primex Sistemas website and would like to know more about the services.",
  ],

  // Auditoria de segurança 25/12/2026 — textos atualizados dos produtos
  "Sócio removido perde o acesso na hora e o código de convite é trocado automaticamente": [
    "El socio eliminado pierde el acceso al instante y el código de invitación se cambia automáticamente",
    "A removed partner loses access immediately and the invite code is changed automatically",
  ],
  "Senha recuperável por códigos de uso único ou link de e-mail válido por 60 minutos, também de uso único": [
    "Contraseña recuperable por códigos de un solo uso o enlace de correo válido por 60 minutos, también de un solo uso",
    "Password recovery via single-use codes or an email link valid for 60 minutes, also single-use",
  ],
  "Cobrança por Pix, boleto e carnê na conta Asaas da própria funerária": [
    "Cobranza por Pix, boleto y carnê en la cuenta Asaas de la propia funeraria",
    "Billing by Pix, bank slip and payment booklet into the funeral home's own Asaas account",
  ],
  "Fila de inadimplência com mensagem pronta para sua equipe conferir e enviar pelo WhatsApp; automação pela API oficial da Meta pode ser contratada à parte": [
    "Fila de pagos atrasados con mensaje listo para que tu equipo lo revise y lo envíe por WhatsApp; la automatización por la API oficial de Meta puede contratarse por separado",
    "Overdue queue with messages ready for your team to check and send on WhatsApp; automation through Meta official API available as a paid add-on",
  ],
  "Contratos, dependentes e carteirinha com QR Code, sem CPF no link": [
    "Contratos, dependientes y credencial con código QR, sin CPF en el enlace",
    "Contracts, dependents and member card with QR code, with no CPF in the link",
  ],
  "Dados de cada empresa isolados, com exportação dos seus dados": [
    "Datos de cada empresa aislados, con exportación de tus datos",
    "Each company's data isolated, with export of your data",
  ],
  "Piloto de 7 dias, sem cartão": ["Piloto de 7 días, sin tarjeta", "7-day pilot, no card required"],
  "Funil de prospecção com fila do dia, follow-up de quem respondeu e mensagem de abordagem pronta. Hoje ele roda internamente na PrimeX: a versão multi-empresa está em preparação e a contratação ainda não está aberta. Entre na lista de abertura para ser avisado.": [
    "Embudo de prospección con fila del día, seguimiento de quien respondió y mensaje de contacto listo. Hoy funciona internamente en PrimeX: la versión multiempresa está en preparación y la contratación aún no está abierta. Entra en la lista de apertura para recibir el aviso.",
    "Prospecting funnel with a daily queue, follow-up for those who replied and ready outreach messages. Today it runs internally at PrimeX: the multi-company version is in preparation and sign-ups are not open yet. Join the opening list to be notified.",
  ],
  "Só WhatsApp, com mensagem por nicho pronta para conferir e enviar, um contato por vez; automação oficial só para quem já respondeu e autorizou contato, à parte": [
    "Solo WhatsApp, con mensaje por nicho listo para revisar y enviar, un contacto a la vez; automatización oficial solo para quien ya respondió y autorizó el contacto, con costo adicional",
    "WhatsApp only, with a ready message per niche for you to check and send, one contact at a time; official automation only for people who replied and opted in, priced separately",
  ],
  "Uma tentativa só: quem não respondeu fica em standby e não volta sozinho para a fila": [
    "Un solo intento: quien no respondió queda en standby y no vuelve solo a la fila",
    "One attempt only: whoever does not reply stays on standby and does not return to the queue on its own",
  ],
  "Versão multi-empresa em preparação; contratação ainda não aberta": [
    "Versión multiempresa en preparación; contratación aún no abierta",
    "Multi-company version in preparation; sign-ups not open yet",
  ],
  "Preço previsto: R$ 49/mês para até 3 usuários": [
    "Precio previsto: R$ 49/mes para hasta 3 usuarios",
    "Planned price: R$ 49/month for up to 3 users",
  ],
  "Contratação ainda não aberta — lista de abertura": [
    "Contratación aún no abierta — lista de apertura",
    "Sign-ups not open yet — opening list",
  ],
  "Usuário adicional: R$ 19/mês · Sem taxa de implantação · Contratação ainda não aberta — lista de abertura": [
    "Usuario adicional: R$ 19/mes · Sin costo de implementación · Contratación aún no abierta — lista de apertura",
    "Additional user: R$ 19/month · No setup fee · Sign-ups not open yet — opening list",
  ],
  "Entrar na lista de abertura do CRM": [
    "Entrar en la lista de apertura del CRM",
    "Join the CRM opening list",
  ],
  "O cliente marca pelo link, sem baixar aplicativo: escolhe serviço, profissional e horário livre. Você vê a agenda do dia numa tela e para de responder mensagem o dia todo só para agendar. Sem promessa de lotar a agenda: é organização, não marketplace nem emissão de nota fiscal.": [
    "El cliente agenda por el enlace, sin descargar aplicación: elige servicio, profesional y horario libre. Ves la agenda del día en una pantalla y dejas de responder mensajes todo el día solo para agendar. Sin promesa de llenar la agenda: es organización, no un marketplace ni emisión de factura.",
    "Clients book through the link, without downloading an app: they choose the service, professional and an open time. You see the day's schedule on one screen and stop answering messages all day just to schedule. No promise of a full schedule: it is organization, not a marketplace or invoice issuing.",
  ],
  "Cliente marca pelo link: serviço, profissional e horário, sem baixar aplicativo": [
    "El cliente agenda por el enlace: servicio, profesional y horario, sin descargar aplicación",
    "Clients book through the link: service, professional and time, without downloading an app",
  ],
  "Lista de espera com mensagem pronta para você conferir e chamar pelo seu WhatsApp; quer envio automático? Implementamos pela API oficial da Meta, à parte": [
    "Lista de espera con mensaje listo para que lo revises y llames por tu WhatsApp; ¿quieres envío automático? Lo implementamos por la API oficial de Meta, con costo adicional",
    "Waitlist with messages ready for you to check and send from your WhatsApp; want automatic sending? We set it up through Meta official API as a paid add-on",
  ],
  "Cliente remarca ou cancela por link seguro": [
    "El cliente reagenda o cancela por un enlace seguro",
    "Clients reschedule or cancel through a secure link",
  ],
  "Teste grátis por 7 dias, com acesso total e sem cartão": [
    "Prueba gratis por 7 días, con acceso total y sin tarjeta",
    "Free 7-day trial, with full access and no card required",
  ],
  "Você deixa o celular ou o computador gravando a reunião que já está acontecendo — presencial, no Meet, Zoom ou WhatsApp — e ele transcreve e monta a ata com resumo, decisões, responsáveis e prazos. Sem robô entrando na sala: o áudio nunca vai para servidor da PrimeX.": [
    "Dejas el celular o la computadora grabando la reunión que ya está ocurriendo — presencial, en Meet, Zoom o WhatsApp — y transcribe y arma el acta con resumen, decisiones, responsables y plazos. Sin robots entrando a la sala: el audio nunca va a un servidor de PrimeX.",
    "You let your phone or computer record the meeting already happening — in person, on Meet, Zoom or WhatsApp — and it transcribes and builds the minutes with summary, decisions, owners and deadlines. No bot joining the room: the audio never goes to a PrimeX server.",
  ],
  "Grava pelo microfone, pelo áudio da chamada ou de um áudio enviado, e transcreve em português no próprio aparelho": [
    "Graba por el micrófono, por el audio de la llamada o desde un audio enviado, y transcribe en portugués en el propio dispositivo",
    "Records via microphone, call audio or an uploaded audio file, and transcribes in Portuguese on the device itself",
  ],
  "Ata com resumo, decisões, responsáveis e prazos, para conferência humana antes de usar": [
    "Acta con resumen, decisiones, responsables y plazos, para revisión humana antes de usar",
    "Minutes with summary, decisions, owners and deadlines, for human review before use",
  ],
  "Peça o consentimento de quem participa antes de gravar": [
    "Pide el consentimiento de quienes participan antes de grabar",
    "Ask participants for consent before recording",
  ],
  "Sem conta, fica tudo no seu aparelho; conta gratuita opcional sincroniza celular e computador": [
    "Sin cuenta, todo queda en tu dispositivo; la cuenta gratuita opcional sincroniza celular y computadora",
    "Without an account, everything stays on your device; an optional free account syncs phone and computer",
  ],
  "O áudio nunca vai para servidor da PrimeX": [
    "El audio nunca va a un servidor de PrimeX",
    "The audio never goes to a PrimeX server",
  ],
  "Sem mensalidade para usar a ferramenta": [
    "Sin mensualidad para usar la herramienta",
    "No monthly fee to use the tool",
  ],
  "Revisor de cadastro fiscal: suba o XML da NF-e/NFC-e ou a planilha de produtos e veja, item a item, o que revisar em NCM, CEST, CFOP, código de barras, CST e cClassTrib de IBS/CBS antes que a nota seja rejeitada. O arquivo fica só no seu navegador. Dá para ver um exemplo fictício sem login e, com conta gratuita, revisar o seu próprio arquivo.": [
    "Revisor de registro fiscal: sube el XML de la NF-e/NFC-e o la planilla de productos y ve, ítem por ítem, qué revisar en NCM, CEST, CFOP, código de barras, CST y cClassTrib de IBS/CBS antes de que la factura sea rechazada. El archivo queda solo en tu navegador. Puedes ver un ejemplo ficticio sin iniciar sesión y, con una cuenta gratuita, revisar tu propio archivo.",
    "Tax registry reviewer: upload the NF-e/NFC-e XML or the product spreadsheet and see, item by item, what to review in NCM, CEST, CFOP, barcode, CST and IBS/CBS cClassTrib before the invoice is rejected. The file stays only in your browser. You can see a fictional example without logging in and, with a free account, review your own file.",
  ],
  "Revisa XML, CSV e Excel, tudo no seu navegador — o arquivo não sai do aparelho": [
    "Revisa XML, CSV y Excel, todo en tu navegador — el archivo no sale del dispositivo",
    "Reviews XML, CSV and Excel, all in your browser — the file never leaves the device",
  ],
  "Exemplo fictício sem login; conta gratuita para revisar o seu próprio arquivo": [
    "Ejemplo ficticio sin iniciar sesión; cuenta gratuita para revisar tu propio archivo",
    "Fictional example without logging in; free account to review your own file",
  ],
  "Revisão assistida por faixa de itens: R$ 300, R$ 600, R$ 1.000 ou R$ 1.500 por loja": [
    "Revisión asistida por rango de ítems: R$ 300, R$ 600, R$ 1.000 o R$ 1.500 por tienda",
    "Assisted review by item tier: R$ 300, R$ 600, R$ 1,000 or R$ 1,500 per store",
  ],
  "Exemplo fictício sem login": ["Ejemplo ficticio sin iniciar sesión", "Fictional example without logging in"],
  "Conta gratuita para revisar o seu arquivo": [
    "Cuenta gratuita para revisar tu archivo",
    "Free account to review your file",
  ],
  "Revisão assistida de R$ 300 a R$ 1.500 por loja, conforme a faixa de itens": [
    "Revisión asistida de R$ 300 a R$ 1.500 por tienda, según el rango de ítems",
    "Assisted review from R$ 300 to R$ 1,500 per store, depending on the item tier",
  ],
  "Como é a segurança do acesso aos sistemas?": [
    "¿Cómo es la seguridad del acceso a los sistemas?",
    "How secure is access to the systems?",
  ],
  "O login é global, com proteção reforçada e limite de tentativas. A recuperação de senha é por e-mail ou código, e trocar a senha encerra as sessões antigas.": [
    "El inicio de sesión es global, con protección reforzada y límite de intentos. La recuperación de contraseña es por correo o código, y cambiar la contraseña cierra las sesiones anteriores.",
    "Sign-in is global, with reinforced protection and an attempt limit. Password recovery is by email or code, and changing your password ends previous sessions.",
  ],
  "O CRM já está aberto para contratação?": [
    "¿El CRM ya está abierto para contratación?",
    "Is the CRM open for sign-ups yet?",
  ],
  "Ainda não. Hoje o CRM roda internamente na PrimeX e a versão multi-empresa está em preparação. O preço previsto é R$ 49/mês para até 3 usuários, com usuário adicional de R$ 19/mês e sem taxa de implantação. Quem quiser ser avisado na abertura pode entrar na lista pelo contato.": [
    "Todavía no. Hoy el CRM funciona internamente en PrimeX y la versión multiempresa está en preparación. El precio previsto es R$ 49/mes para hasta 3 usuarios, con usuario adicional de R$ 19/mes y sin costo de implementación. Quien quiera recibir el aviso de apertura puede entrar en la lista por el contacto.",
    "Not yet. Today the CRM runs internally at PrimeX and the multi-company version is in preparation. The planned price is R$ 49/month for up to 3 users, with an additional user at R$ 19/month and no setup fee. If you want to be notified at opening, you can join the list through the contact page.",
  ],
  "Funil de prospecção com fila do dia, follow-up de quem respondeu, no seu controle, e classificação da melhor oferta para cada perfil de negócio. Hoje roda internamente na PrimeX; a versão multi-empresa está em preparação e a contratação ainda não está aberta.": [
    "Embudo de prospección con fila del día, seguimiento de quien respondió, bajo tu control, y clasificación de la mejor oferta para cada perfil de negocio. Hoy funciona internamente en PrimeX; la versión multiempresa está en preparación y la contratación aún no está abierta.",
    "Prospecting funnel with a daily queue, follow-up for those who replied, under your control, and ranking of the best offer for each business profile. Today it runs internally at PrimeX; the multi-company version is in preparation and sign-ups are not open yet.",
  ],
  "Sistemas prontos para cobrança, gestão funerária, presença local e agenda — e o CRM de prospecção em preparação, com lista de abertura. Além deles, criamos sob medida o que a sua empresa pedir.": [
    "Sistemas listos para cobranza, gestión funeraria, presencia local y agenda — y el CRM de prospección en preparación, con lista de apertura. Además, creamos a medida lo que tu empresa pida.",
    "Ready-made systems for billing, funeral management, local presence and scheduling — and the prospecting CRM in preparation, with an opening list. Beyond them, we build whatever your company asks for.",
  ],
  "O lembrete pelo WhatsApp é automático?": [
    "¿El recordatorio por WhatsApp es automático?",
    "Are WhatsApp reminders automatic?",
  ],
  "A mensagem já vem escrita: abre no seu WhatsApp, você confere e envia, sem digitar nada. Quer que ela saia sozinha? Implementamos o envio automático pela API oficial da Meta, com implementação e custos de uso à parte — sem robô não oficial, respeitadas as políticas da Meta.": [
    "El mensaje ya viene redactado: se abre en tu WhatsApp, lo revisas y lo envías, sin escribir nada. ¿Quieres que salga solo? Implementamos el envío automático por la API oficial de Meta, con implementación y costos de uso por separado, sin robots no oficiales, respetando las políticas de Meta.",
    "The message comes pre-written: it opens in your WhatsApp, you check and send it, no typing. Want it to go out on its own? We implement automatic sending through Meta official API, with setup and usage costs priced separately — no unofficial bots, respecting Meta policies.",
  ],
  "Teste grátis por 7 dias, sem cartão (um por e-mail)": [
    "Prueba gratuita de 7 días, sin tarjeta (una por correo electrónico)",
    "Free 7-day trial, no card required (one per email)",
  ],
  "Primeira mensalidade só 30 dias após a aprovação dos R$ 497": [
    "La primera mensualidad se cobra 30 días después de aprobado el pago de R$ 497, no antes",
    "First monthly payment only 30 days after approval of the R$ 497",
  ],
  "Teste grátis por 7 dias, sem cartão e sem taxa de implantação": [
    "Prueba gratis por 7 días, sin tarjeta y sin costo de implementación",
    "Free 7-day trial, no card required and no setup fee",
  ],

  // Websites sob medida + Decore Cortinas (26/12/2026)
  "Website, app e sistema sob medida": ["Sitio web, app y sistema a medida", "Custom website, app and system"],
  "Produtos prontos para a rotina da sua empresa — e, quando nenhum pronto resolve, desenhamos e construímos sob medida: website, aplicativo instalável no celular, sistema interno ou automação para o seu processo. Atendemos empresas em toda a América do Sul, de forma remota, em português, espanhol e inglês.": [
    "Productos listos para la rutina de tu empresa — y, cuando ninguno resuelve, diseñamos y construimos a medida: sitio web, aplicación instalable en el celular, sistema interno o automatización para tu proceso. Atendemos empresas en toda Sudamérica, de forma remota, en portugués, español e inglés.",
    "Ready-made products for your business routine — and when none of them fits, we design and build custom: a website, an installable phone app, an internal system or automation for your process. We serve businesses across South America, remotely, in Portuguese, Spanish and English.",
  ],
  "Websites sob medida, sem modelo pronto": ["Sitios web a medida, sin plantilla", "Custom websites, no template"],
  "Desenvolvemos websites com a mais alta tecnologia — rápidos no celular, design sob medida para a sua marca e caminho direto para o seu WhatsApp. Não é só prompt: é código escrito, revisado e testado antes de ir ao ar. Sem promessa de ranking nem de venda: site bem feito facilita encontrar, entender e chamar.": [
    "Desarrollamos sitios web con la más alta tecnología: rápidos en el celular, diseño a medida para tu marca y camino directo a tu WhatsApp. No es solo un prompt: es código escrito, revisado y probado antes de publicarse. Sin promesa de posicionamiento ni de ventas: un sitio bien hecho facilita encontrar, entender y contactar.",
    "We develop websites with state-of-the-art technology — fast on the phone, custom design for your brand, and a direct path to your WhatsApp. It is not just a prompt: it is code written, reviewed and tested before going live. No promise of ranking or sales: a well-built website makes it easier to find you, understand you and reach out.",
  ],
  "Design sob medida, sem modelo pronto": ["Diseño a medida, sin plantilla", "Custom design, no template"],
  "Feito para o celular primeiro": ["Hecho primero para el celular", "Built for the phone first"],
  "Botão de WhatsApp com mensagem pronta": ["Botón de WhatsApp con mensaje listo", "WhatsApp button with a ready message"],
  "Serviços, fotos e processo claros": ["Servicios, fotos y proceso claros", "Clear services, photos and process"],
  "Base técnica para o Google entender a página": ["Base técnica para que Google entienda la página", "Technical base so Google understands the page"],
  "Código revisado e testado antes de publicar": ["Código revisado y probado antes de publicar", "Code reviewed and tested before publishing"],
  "Quero um website assim": ["Quiero un sitio así", "I want a website like this"],
  "Ver exemplo real: Decore Cortinas": ["Ver ejemplo real: Decore Cortinas", "See a real example: Decore Cortinas"],
  "Olá! Quero um website sob medida da PrimeX.": ["¡Hola! Quiero un sitio web a medida de PrimeX.", "Hi! I want a custom website from PrimeX."],
  "Exemplo real · Website sob medida": ["Ejemplo real · Sitio web a medida", "Real example · Custom website"],
  "Site real, no ar, feito sob medida para um ateliê de cortinas: ambientes, tecidos e o processo de trabalho apresentados com clareza — e um montador de pedido que abre o WhatsApp da loja com a mensagem pronta, para o cliente só conferir e enviar.": [
    "Sitio real, en línea, hecho a medida para un taller de cortinas: ambientes, telas y el proceso de trabajo presentados con claridad, y un armador de pedido que abre el WhatsApp de la tienda con el mensaje listo para que el cliente solo lo revise y lo envíe.",
    "A real website, live, custom-built for a curtain atelier: rooms, fabrics and the work process presented clearly — plus an order builder that opens the store WhatsApp with the message ready for the customer to check and send.",
  ],
  "Página inicial do site da Decore Cortinas, com ambiente de sala e cortinas sob medida": [
    "Página inicial del sitio de Decore Cortinas, con ambiente de sala y cortinas a medida",
    "Decore Cortinas website home page, with a living room and custom curtains",
  ],
  "Ver o site da Decore": ["Ver el sitio de Decore", "See the Decore website"],
  "Sistemas prontos para cobrança, gestão funerária, presença local e agenda — e o CRM de prospecção em preparação, com lista de abertura. Além deles, desenvolvemos websites sob medida — como o da Decore Cortinas — e criamos sob medida o que a sua empresa pedir.": [
    "Sistemas listos para cobranza, gestión funeraria, presencia local y agenda — y el CRM de prospección en preparación, con lista de apertura. Además, desarrollamos sitios web a medida, como el de Decore Cortinas, y creamos a medida lo que tu empresa pida.",
    "Ready-made systems for billing, funeral management, local presence and scheduling — and the prospecting CRM in preparation, with an opening list. Beyond them, we develop custom websites, like Decore Cortinas, and build whatever your company asks for.",
  ],
  "Projetos reais,": ["Proyectos reales,", "Real projects,"],
  "Websites e sistemas reais, construídos para resolver problemas reais. Veja o que já saiu do papel — e clique para ver funcionando.": [
    "Sitios web y sistemas reales, construidos para resolver problemas reales. Mira lo que ya salió del papel — y haz clic para verlo funcionando.",
    "Real websites and systems, built to solve real problems. See what is already off the drawing board — and click to see it working.",
  ],
}
