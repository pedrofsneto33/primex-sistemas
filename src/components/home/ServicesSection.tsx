"use client"

/**
 * Sob medida premium (25/12/2026) — consenso de 3 frentes (posicionamento,
 * técnica e direção de arte): os produtos prontos provam capacidade; esta
 * seção mostra que a PrimeX desenha e constrói aplicativo instalável,
 * sistema interno e automação para o processo da empresa. Montador
 * interativo ilustrativo (não é tela real nem proposta fechada): o visitante
 * escolhe operação + gargalo e vê os módulos que entrariam na solução.
 * Honesto: aplicativo instalável sem loja (PWA), não app nativo de loja;
 * escopo, prazo e preço fechados antes de começar.
 */
import { useEffect, useState } from "react"
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Check,
  ClipboardList,
  CreditCard,
  Landmark,
  LayoutDashboard,
  Lock,
  MessageCircle,
  Plug,
  Smartphone,
} from "lucide-react"
import { whatsappLink } from "@/data/site"
import { detectLang, LANG_EVENT, type Lang } from "@/lib/i18n"

type L = Record<Lang, string>

const t = {
  eyebrow: { pt: "Sob medida, sem molde", es: "A medida, sin molde", en: "Custom, no template" },
  titleA: { pt: "Website ou software feito para a sua empresa.", es: "Sitio web o software hecho para tu empresa.", en: "A website or software built for your business." },
  titleB: { pt: "Não o contrário.", es: "No al revés.", en: "Not the other way around." },
  sub: {
    pt: "Desenvolvemos websites com a mais alta tecnologia — rápidos no celular, design sob medida sem modelo pronto e caminho direto para o seu WhatsApp. Não é só prompt: é código escrito, revisado e testado antes de ir ao ar. E quando o problema é operação, construímos o aplicativo instalável, o sistema interno ou a automação — do levantamento à publicação.",
    es: "Desarrollamos sitios web con la más alta tecnología: rápidos en el celular, diseño a medida sin plantilla y camino directo a tu WhatsApp. No es solo un prompt: es código escrito, revisado y probado antes de publicarse. Y cuando el problema es la operación, construimos la aplicación instalable, el sistema interno o la automatización, del relevamiento a la publicación.",
    en: "We develop websites with state-of-the-art technology — fast on the phone, custom design with no template, and a direct path to your WhatsApp. It is not just a prompt: it is code written, reviewed and tested before going live. And when the problem is operations, we build the installable app, the internal system or the automation — from discovery to launch.",
  },
  decoreEyebrow: { pt: "Exemplo real · Website sob medida", es: "Ejemplo real · Sitio web a medida", en: "Real example · Custom website" },
  decoreText: {
    pt: "Site real, no ar, feito sob medida para um ateliê de cortinas: ambientes, tecidos e o processo de trabalho apresentados com clareza — e um montador de pedido que abre o WhatsApp da loja com a mensagem pronta, para o cliente só conferir e enviar.",
    es: "Sitio real, en línea, hecho a medida para un taller de cortinas: ambientes, telas y el proceso de trabajo presentados con claridad, y un armador de pedido que abre el WhatsApp de la tienda con el mensaje listo para que el cliente solo lo revise y lo envíe.",
    en: "A real website, live, custom-built for a curtain atelier: rooms, fabrics and the work process presented clearly — plus an order builder that opens the store WhatsApp with the message ready for the customer to check and send.",
  },
  decoreCta: { pt: "Ver o site da Decore", es: "Ver el sitio de Decore", en: "See the Decore website" },
  decoreWant: { pt: "Quero um website assim", es: "Quiero un sitio así", en: "I want a website like this" },
  decoreWa: {
    pt: "Olá! Vi o site da Decore Cortinas e quero um website sob medida da PrimeX.",
    es: "¡Hola! Vi el sitio de Decore Cortinas y quiero un sitio web a medida de PrimeX.",
    en: "Hi! I saw the Decore Cortinas website and I want a custom website from PrimeX.",
  },
  mesaEyebrow: { pt: "Exemplo real · Gestão pública", es: "Ejemplo real · Gestión pública", en: "Real example · Public sector" },
  mesaLead: { pt: "Também desenvolvemos para órgãos públicos.", es: "También desarrollamos para organismos públicos.", en: "We also build for public-sector organizations." },
  mesaText: {
    pt: "Software de integração do controle interno, desenvolvido para apoiar uma rotina de fiscalização em prefeitura: a equipe registra o trabalho em lançamento manual assistido, confere antes do fechamento e acompanha os relatórios internos dos lançamentos registrados — sem planilha paralela. Não se integra automaticamente aos sistemas oficiais do órgão nem os substitui: trabalha ao lado deles, como ferramenta de apoio à organização interna.",
    es: "Software de integración del control interno, desarrollado para apoyar una rutina de fiscalización en una municipalidad: el equipo registra el trabajo con carga manual asistida, lo verifica antes del cierre y sigue los informes internos de los registros cargados, sin planillas paralelas. No se integra automáticamente a los sistemas oficiales del organismo ni los reemplaza: trabaja junto a ellos, como herramienta de apoyo a la organización interna.",
    en: "Internal-control integration software built to support a city hall inspection routine: the team records work through assisted manual entry, checks it before closing, and follows internal reports of the recorded entries — no parallel spreadsheets. It does not automatically integrate with or replace the agency's official systems: it works alongside them as a tool supporting internal organization.",
  },
  mesaB1: { pt: "Lançamento guiado para a equipe", es: "Carga guiada para el equipo", en: "Guided entry for the team" },
  mesaB2: { pt: "Conferência antes do fechamento", es: "Verificación antes del cierre", en: "Checks before closing" },
  mesaB3: { pt: "Relatórios dos lançamentos registrados", es: "Informes de los registros cargados", en: "Reports of the recorded entries" },
  mesaNote: {
    pt: "Sistema interno sob medida, sem venda nem demonstração pública — por isso não há link de entrada nesta página.",
    es: "Sistema interno a medida, sin venta ni demostración pública, por lo que no hay enlace de ingreso en esta página.",
    en: "A custom internal system, not for sale and with no public demo — which is why there is no sign-in link on this page.",
  },
  mesaCta: { pt: "Conversar no WhatsApp", es: "Hablar por WhatsApp", en: "Chat on WhatsApp" },
  mesaWa: {
    pt: "Olá! Vi a Mesa Fiscal no site da PrimeX e quero conversar sobre um sistema para órgão público.",
    es: "¡Hola! Vi Mesa Fiscal en el sitio de PrimeX y quiero hablar sobre un sistema para un organismo público.",
    en: "Hi! I saw Mesa Fiscal on the PrimeX website and I'd like to talk about a public-sector system.",
  },
  step1: { pt: "1 · Sua operação", es: "1 · Tu operación", en: "1 · Your operation" },
  step2: { pt: "2 · Onde trava hoje", es: "2 · Dónde se traba hoy", en: "2 · Where it gets stuck today" },
  panelTitle: { pt: "Sua solução montada", es: "Tu solución armada", en: "Your assembled solution" },
  panelNote: {
    pt: "Montagem ilustrativa, não é proposta fechada. Escopo, prazo e preço fechado por escrito antes de começar — e se não fizer sentido para a sua empresa, a gente diz antes.",
    es: "Armado ilustrativo, no es una propuesta cerrada. Alcance, plazo y precio cerrado por escrito antes de empezar — y si no tiene sentido para tu empresa, te lo decimos antes.",
    en: "Illustrative assembly, not a fixed proposal. Scope, deadline and fixed price in writing before starting — and if it doesn't make sense for your business, we say so upfront.",
  },
  cta: { pt: "Contar meu problema no WhatsApp", es: "Contar mi problema por WhatsApp", en: "Tell us your problem on WhatsApp" },
  wa: {
    pt: (op: string, dor: string) => `Olá! Quero conversar sobre um aplicativo ou sistema sob medida. Minha operação: ${op}. Onde trava hoje: ${dor}.`,
    es: (op: string, dor: string) => `¡Hola! Quiero conversar sobre una aplicación o sistema a medida. Mi operación: ${op}. Dónde se traba hoy: ${dor}.`,
    en: (op: string, dor: string) => `Hi! I'd like to talk about a custom app or system. My operation: ${op}. Where it gets stuck today: ${dor}.`,
  },
} satisfies Record<string, L | Record<Lang, (a: string, b: string) => string>>

type Op = { id: string; label: L; modules: L[] }
const OPS: Op[] = [
  {
    id: "loja",
    label: { pt: "Loja e vendas", es: "Tienda y ventas", en: "Store and sales" },
    modules: [
      { pt: "Catálogo com pedido pelo celular", es: "Catálogo con pedido desde el celular", en: "Catalog with ordering from the phone" },
      { pt: "Orçamento organizado, sem perder conversa", es: "Presupuesto organizado, sin perder conversaciones", en: "Organized quotes, no lost conversations" },
      { pt: "Pagamento e confirmação no mesmo fluxo", es: "Pago y confirmación en el mismo flujo", en: "Payment and confirmation in one flow" },
    ],
  },
  {
    id: "agenda",
    label: { pt: "Clínica, salão e agenda", es: "Clínica, salón y agenda", en: "Clinic, salon and scheduling" },
    modules: [
      { pt: "Agendamento online com lembrete pronto para enviar", es: "Reserva en línea con recordatorio listo para enviar", en: "Online booking with ready-to-send reminders" },
      { pt: "Sinal ou mensalidade com cobrança organizada", es: "Seña o mensualidad con cobro organizado", en: "Deposit or monthly fee with organized billing" },
      { pt: "Agenda da equipe com papéis separados", es: "Agenda del equipo con roles separados", en: "Team schedule with separate roles" },
    ],
  },
  {
    id: "campo",
    label: { pt: "Oficina e serviço em campo", es: "Taller y servicio en campo", en: "Workshop and field service" },
    modules: [
      { pt: "Ordem de serviço do início à entrega", es: "Orden de trabajo del inicio a la entrega", en: "Work order from start to delivery" },
      { pt: "Visita registrada com foto e assinatura", es: "Visita registrada con foto y firma", en: "Visit recorded with photo and signature" },
      { pt: "Peças, comissão e prazo sob controle", es: "Piezas, comisión y plazo bajo control", en: "Parts, commission and deadlines under control" },
    ],
  },
  {
    id: "pedidos",
    label: { pt: "Distribuidora e pedidos", es: "Distribuidora y pedidos", en: "Distribution and orders" },
    modules: [
      { pt: "Pedido do representante sem ligação", es: "Pedido del representante sin llamadas", en: "Rep orders without phone calls" },
      { pt: "Estoque e rota acompanhados no painel", es: "Stock y ruta seguidos en el panel", en: "Stock and routes tracked on the dashboard" },
      { pt: "Cobrança e vencimento no mesmo sistema", es: "Cobro y vencimiento en el mismo sistema", en: "Billing and due dates in the same system" },
    ],
  },
  {
    id: "interno",
    label: { pt: "Equipe e operação interna", es: "Equipo y operación interna", en: "Team and internal operations" },
    modules: [
      { pt: "Tarefas, aprovações e responsáveis claros", es: "Tareas, aprobaciones y responsables claros", en: "Tasks, approvals and clear owners" },
      { pt: "Dono, equipe e cliente cada um no seu acesso", es: "Dueño, equipo y cliente, cada uno en su acceso", en: "Owner, team and client each with their own access" },
      { pt: "Relatório pronto, sem esperar o fim do mês", es: "Informe listo, sin esperar fin de mes", en: "Reports ready, no waiting for month-end" },
    ],
  },
  {
    id: "publico",
    label: { pt: "Órgão público e fiscalização", es: "Organismo público y fiscalización", en: "Public sector and inspection" },
    modules: [
      { pt: "Lançamento manual assistido, guiado para a equipe", es: "Carga manual asistida, guiada para el equipo", en: "Assisted manual entry, guided for the team" },
      { pt: "Conferência e responsáveis antes do fechamento", es: "Verificación y responsables antes del cierre", en: "Checks and owners before closing" },
      { pt: "Relatório interno por período, sem planilha paralela", es: "Informe interno por período, sin planilla paralela", en: "Internal period reports, no parallel spreadsheet" },
    ],
  },
]

const DORES: { id: string; label: L; module: L }[] = [
  {
    id: "whatsapp",
    label: { pt: "WhatsApp bagunçado", es: "WhatsApp desordenado", en: "Messy WhatsApp" },
    module: { pt: "Fila organizada com mensagem pronta para sua equipe conferir e enviar; automático pela API oficial da Meta à parte", es: "Cola organizada con mensaje listo para que tu equipo lo revise y lo envíe; automático por la API oficial de Meta, costo adicional", en: "Organized queue with ready messages for your team to check and send; automatic sending via Meta official API as a paid add-on" },
  },
  {
    id: "planilha",
    label: { pt: "Planilha e caderno", es: "Planilla y cuaderno", en: "Spreadsheet and notebook" },
    module: { pt: "Tudo num sistema só, com histórico e busca", es: "Todo en un solo sistema, con historial y búsqueda", en: "Everything in one system, with history and search" },
  },
  {
    id: "cobranca",
    label: { pt: "Cobrança manual", es: "Cobro manual", en: "Manual billing" },
    module: { pt: "Vencimento, aviso e baixa sem retrabalho", es: "Vencimiento, aviso y registro sin retrabajo", en: "Due dates, notices and posting without rework" },
  },
  {
    id: "controle",
    label: { pt: "Dono sem controle", es: "Dueño sin control", en: "Owner without control" },
    module: { pt: "Painel do dono: vendas, atrasos e pendências", es: "Panel del dueño: ventas, atrasos y pendientes", en: "Owner dashboard: sales, delays and pending items" },
  },
]

const CAPS: { icon: typeof Smartphone; title: L; text: L }[] = [
  {
    icon: Smartphone,
    title: { pt: "Aplicativo no celular", es: "Aplicación en el celular", en: "App on the phone" },
    text: {
      pt: "Instalável no Android e no iPhone, sem loja de aplicativo e sem esperar aprovação para atualizar.",
      es: "Instalable en Android y iPhone, sin tienda de aplicaciones y sin esperar aprobación para actualizar.",
      en: "Installable on Android and iPhone, no app store and no waiting for approval to update.",
    },
  },
  {
    icon: ClipboardList,
    title: { pt: "Sistema da operação", es: "Sistema de la operación", en: "Operations system" },
    text: {
      pt: "Ordens, estoque, comissões, tarefas e aprovações do jeito que a sua equipe já trabalha.",
      es: "Órdenes, stock, comisiones, tareas y aprobaciones como tu equipo ya trabaja.",
      en: "Orders, stock, commissions, tasks and approvals the way your team already works.",
    },
  },
  {
    icon: MessageCircle,
    title: { pt: "Atendimento organizado", es: "Atención organizada", en: "Organized support" },
    text: {
      pt: "Catálogo, orçamento e lembrete prontos para sua equipe conferir e enviar — ou automação pela API oficial da Meta, à parte, sem robô não oficial, respeitadas as políticas da plataforma.",
      es: "Catálogo, presupuesto y recordatorio listos para que tu equipo los revise y los envíe, o automatización por la API oficial de Meta con costo adicional, sin robots no oficiales, respetando las políticas de la plataforma.",
      en: "Catalog, quotes and reminders ready for your team to check and send — or automation through Meta official API as a paid add-on, no unofficial bots, respecting platform policies.",
    },
  },
  {
    icon: CalendarCheck,
    title: { pt: "Agenda e cobrança juntas", es: "Agenda y cobro juntos", en: "Scheduling and billing together" },
    text: {
      pt: "Horário marcado, sinal, mensalidade e vencimento num fluxo só.",
      es: "Horario reservado, seña, mensualidad y vencimiento en un solo flujo.",
      en: "Booked time, deposit, monthly fee and due date in a single flow.",
    },
  },
  {
    icon: LayoutDashboard,
    title: { pt: "Painel do dono", es: "Panel del dueño", en: "Owner dashboard" },
    text: {
      pt: "Vendas, atrasos e desempenho da equipe sem esperar relatório no fim do mês.",
      es: "Ventas, atrasos y desempeño del equipo sin esperar el informe de fin de mes.",
      en: "Sales, delays and team performance without waiting for the month-end report.",
    },
  },
  {
    icon: Plug,
    title: { pt: "Integração com o que você já usa", es: "Integración con lo que ya usas", en: "Integration with what you already use" },
    text: {
      pt: "Site, pagamento e sistema atual conversando quando houver acesso ou API disponível.",
      es: "Sitio, pago y sistema actual conectados cuando haya acceso o API disponible.",
      en: "Website, payments and your current system connected when access or an API is available.",
    },
  },
]

export default function ServicesSection() {
  const [lang, setLangState] = useState<Lang>("pt")
  const [opId, setOpId] = useState(OPS[0].id)
  const [dorId, setDorId] = useState(DORES[0].id)

  useEffect(() => {
    setLangState(detectLang())
    const onLang = (e: Event) => setLangState((e as CustomEvent<Lang>).detail)
    window.addEventListener(LANG_EVENT, onLang)
    return () => window.removeEventListener(LANG_EVENT, onLang)
  }, [])

  const op = OPS.find((o) => o.id === opId) ?? OPS[0]
  const dor = DORES.find((d) => d.id === dorId) ?? DORES[0]
  const publicDor: L = {
    pt: "Controle interno organizado, sem planilha paralela",
    es: "Control interno organizado, sin planilla paralela",
    en: "Organized internal control, no parallel spreadsheet",
  }
  const modules = [...op.modules, op.id === "publico" ? publicDor : dor.module]

  const chip = (active: boolean) =>
    `flex h-full min-h-[73px] w-full items-center justify-center rounded-2xl border-2 px-3 py-2 text-center text-sm leading-tight min-[360px]:min-h-[64px] md:min-h-[56px] md:w-auto md:rounded-full md:px-5 md:text-[15px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primex-green-text ${
      active
        ? "border-primex-black bg-primex-black text-primex-white"
        : "border-primex-line bg-primex-white text-primex-ink hover:border-primex-black"
    }`

  return (
    <section id="servicos" className="scroll-mt-20 bg-primex-surface text-primex-ink">
      <div className="mx-auto max-w-[1200px] px-5 py-10 md:px-6 md:py-28">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primex-green-text">{t.eyebrow[lang]}</p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl md:mt-4 md:text-5xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
          {t.titleA[lang]} <span className="text-primex-green-text">{t.titleB[lang]}</span>
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] md:mt-5 md:text-[17px] leading-relaxed text-primex-gray-700">{t.sub[lang]}</p>

        <article className="mt-8 rounded-[24px] border border-primex-line bg-primex-white p-5 md:mt-12 md:grid md:grid-cols-[1fr_auto] md:items-center md:gap-10 md:rounded-[28px] md:p-10">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primex-green-text">{t.decoreEyebrow[lang]}</p>
            <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight md:mt-3 md:text-3xl">Decore Cortinas</h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-primex-gray-700 md:text-[15px]">{t.decoreText[lang]}</p>
          </div>
          <div className="mt-5 flex flex-col items-stretch md:mt-0 md:w-64">
            <a
              href="https://decorecortinas.primexsistemas.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-primex-green px-6 text-sm font-bold text-primex-black transition-colors hover:bg-primex-green-hover"
            >
              {t.decoreCta[lang]} <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a
              href={whatsappLink(t.decoreWa[lang])}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-11 w-full items-center justify-center text-sm font-semibold text-primex-ink underline underline-offset-4 transition-colors hover:text-primex-green-text"
            >
              {t.decoreWant[lang]}
            </a>
          </div>
        </article>

        <article id="orgaos-publicos" className="mt-4 scroll-mt-24 rounded-[24px] bg-primex-black p-5 text-primex-white md:mt-6 md:rounded-[28px] md:p-10">
          <div className="grid min-w-0 gap-6 md:gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-primex-green-light md:text-xs">
                <Landmark size={16} aria-hidden="true" className="shrink-0" />
                {t.mesaEyebrow[lang]}
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight md:mt-3 md:text-3xl">Mesa Fiscal</h3>
              <p className="mt-2 font-display text-lg font-bold leading-snug text-primex-green md:text-xl">{t.mesaLead[lang]}</p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-primex-gray-300 md:text-[15px]">{t.mesaText[lang]}</p>
              <a
                href={whatsappLink(t.mesaWa[lang])}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-primex-green px-6 text-center text-sm font-bold leading-tight text-primex-black transition-colors hover:bg-primex-green-hover sm:w-auto"
              >
                {t.mesaCta[lang]} <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
              </a>
            </div>
            <div className="min-w-0 lg:border-l lg:border-primex-gray-800 lg:pl-10">
              <ul className="space-y-2.5">
                {[t.mesaB1, t.mesaB2, t.mesaB3].map((b) => (
                  <li key={b.pt} className="flex items-start gap-2.5 text-sm font-semibold leading-snug md:text-[15px]">
                    <Check size={18} className="mt-0.5 shrink-0 text-primex-green" aria-hidden="true" />
                    <span className="min-w-0">{b[lang]}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 flex items-start gap-2.5 border-t border-primex-gray-700 pt-4 text-[13px] leading-relaxed text-primex-gray-300 md:text-sm">
                <Lock size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-primex-green" />
                <span className="min-w-0">{t.mesaNote[lang]}</span>
              </p>
            </div>
          </div>
        </article>

        <div className="mt-8 grid min-w-0 gap-4 md:mt-12 md:gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="min-w-0 rounded-[24px] border border-primex-line bg-primex-white p-5 md:rounded-[28px] md:p-10">
            <p className="text-sm font-extrabold uppercase tracking-[0.14em]">{t.step1[lang]}</p>
            <div className="mt-3 grid auto-rows-fr grid-cols-2 gap-2 md:mt-4 md:flex md:flex-wrap md:gap-3" role="group" aria-label={t.step1[lang]}>
              {OPS.map((o) => (
                <button key={o.id} type="button" aria-pressed={o.id === opId} onClick={() => setOpId(o.id)} className={chip(o.id === opId)}>
                  {o.label[lang]}
                </button>
              ))}
            </div>
            <p className="mt-6 text-sm font-extrabold md:mt-10 uppercase tracking-[0.14em]">{t.step2[lang]}</p>
            <div className="mt-3 grid auto-rows-fr grid-cols-2 gap-2 md:mt-4 md:flex md:flex-wrap md:gap-3" role="group" aria-label={t.step2[lang]}>
              {DORES.map((d) => (
                <button key={d.id} type="button" aria-pressed={d.id === dorId} onClick={() => setDorId(d.id)} className={chip(d.id === dorId)}>
                  {d.label[lang]}
                </button>
              ))}
            </div>
          </div>

          <div className="flex min-w-0 flex-col rounded-[24px] bg-primex-black p-5 md:rounded-[28px] md:p-10 text-primex-white md:p-10" aria-live="polite">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primex-green-light">{t.panelTitle[lang]}</p>
            <p className="mt-2 font-display text-xl md:mt-3 md:text-2xl font-extrabold tracking-tight">
              {op.label[lang]} <span className="text-primex-green">+</span> {dor.label[lang]}
            </p>
            <ul className="mt-4 space-y-2 md:mt-6 md:space-y-3">
              {modules.map((m) => (
                <li key={m.pt} className="flex items-start gap-2.5 rounded-2xl bg-primex-gray-900 px-3.5 py-2.5 text-sm md:gap-3 md:px-4 md:py-3 md:text-[15px] font-semibold leading-snug">
                  <Check size={18} className="mt-0.5 shrink-0 text-primex-green" aria-hidden="true" />
                  {m[lang]}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[13px] leading-relaxed text-primex-gray-300 md:mt-6 md:text-sm">{t.panelNote[lang]}</p>
            <a
              href={whatsappLink(t.wa[lang](op.label[lang], dor.label[lang]))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-12 md:mt-8 md:min-h-[52px] items-center justify-center gap-2 rounded-full bg-primex-green px-6 text-center text-[15px] font-bold text-primex-black transition-colors hover:bg-primex-green-hover"
            >
              {t.cta[lang]}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 md:mt-6 md:gap-6 lg:grid-cols-3">
          {CAPS.map((cap) => (
            <article key={cap.title.pt} className="min-w-0 rounded-[20px] border border-primex-line bg-primex-white p-4 md:rounded-[28px] md:p-7">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primex-green-soft md:h-12 md:w-12 md:rounded-2xl">
                <cap.icon size={24} strokeWidth={2} className="text-primex-green-text" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-display text-base leading-tight md:mt-5 md:text-xl font-extrabold tracking-tight">{cap.title[lang]}</h3>
              <p className="mt-1.5 text-[13px] leading-snug md:mt-2 md:text-[15px] md:leading-relaxed text-primex-gray-700">{cap.text[lang]}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
