"use client"

/**
 * Demonstração ilustrativa (25/12/2026): substitui a seção genérica "Hoje na sua empresa".
 * Mini-vídeos interativos ilustrativos — NÃO são as telas reais dos
 * aplicativos; dados de exemplo rotulados e links para ver cada produto. Sem vídeo pesado: animação
 * leve em CSS/JS, play/pause, toque para avançar e respeito a
 * prefers-reduced-motion. Nenhum dado real de cliente é exibido.
 */
import { useEffect, useRef, useState } from "react"
import { Pause, Play, Check, ChevronRight } from "lucide-react"
import { detectLang, LANG_EVENT, type Lang } from "@/lib/i18n"

type Row = { label: string; value?: string; tag?: string; tone?: "green" | "amber" | "red" | "dark" }
type Step = { caption: string; title: string; rows: Row[]; cta?: string; bubble?: string; done?: string }
type Product = {
  id: string
  name: string
  audience: Record<Lang, string>
  header: string
  href: string
  steps: Step[]
}

const PRODUCTS: Product[] = [
  {
    id: "credores",
    href: "https://credores.primexsistemas.com",
    name: "PrimeX Credores",
    audience: {
      pt: "Para quem empresta dinheiro e cobra",
      es: "Para quien presta dinero y cobra",
      en: "For people who lend money and collect",
    },
    header: "#06382a",
    steps: [
      {
        caption: "O painel mostra quem vence hoje e quem atrasou",
        title: "Carteira · Painel",
        rows: [
          { label: "A receber", value: "R$ 8.420,00", tag: "13 parcelas" },
          { label: "Vence hoje", value: "R$ 300,00", tag: "hoje", tone: "amber" },
          { label: "Atrasado", value: "R$ 450,00", tag: "12d atrasado", tone: "red" },
        ],
        cta: "Cobrar agora",
      },
      {
        caption: "A cobrança abre pronta para você conferir e enviar no WhatsApp",
        title: "Cobrança",
        rows: [
          { label: "Cliente de exemplo", value: "R$ 300,00", tag: "Parcela 1 · hoje", tone: "amber" },
          { label: "Saldo + multa/mora calculados", value: "R$ 12,00" },
        ],
        cta: "Cobrar no WhatsApp",
      },
      {
        caption: "A mensagem já vai escrita para você conferir e enviar",
        title: "WhatsApp",
        rows: [],
        bubble: "Olá! Sua parcela de R$ 300,00 vence hoje. Pode pagar por Pix? Obrigado!",
        cta: "Enviar",
      },
      {
        caption: "Recebeu, marca no app e a carteira atualiza",
        title: "Pagamento registrado",
        rows: [
          { label: "Recebido no mês", value: "R$ 500,00", tag: "+ R$ 300,00", tone: "green" },
          { label: "Próximo vencimento", value: "em 7 dias" },
        ],
        done: "Parcela baixada",
      },
    ],
  },
  {
    id: "eternityos",
    href: "https://eternityos.primexsistemas.com/landing",
    name: "EternityOS",
    audience: {
      pt: "Para funerárias e planos assistenciais",
      es: "Para funerarias y planes asistenciales",
      en: "For funeral homes and assistance plans",
    },
    header: "#070b14",
    steps: [
      {
        caption: "Associados, contratos e dependentes num sistema só",
        title: "Painel da funerária",
        rows: [
          { label: "Associados ativos", value: "1.240", tag: "exemplo", tone: "green" },
          { label: "Contratos vencendo", value: "18", tag: "este mês", tone: "amber" },
          { label: "Inadimplência", value: "R$ 3.180,00", tag: "fila pronta", tone: "red" },
        ],
        cta: "Abrir operação do dia",
      },
      {
        caption: "Ordem de serviço, capela e estoque na mesma tela",
        title: "Ordem de serviço",
        rows: [
          { label: "Capela 1", tag: "em uso", tone: "amber" },
          { label: "Equipe de plantão", tag: "confirmada", tone: "green" },
          { label: "Estoque de urnas", value: "12 un." },
        ],
        cta: "Nova ordem de serviço",
      },
      {
        caption: "Cobrança Pix, boleto e carnê na conta da funerária",
        title: "Cobrança do plano",
        rows: [
          { label: "Mensalidade do plano", value: "R$ 89,90", tag: "Pix", tone: "green" },
          { label: "Cai na conta da empresa", tag: "sem intermediário", tone: "dark" },
        ],
        cta: "Gerar cobrança",
      },
      {
        caption: "Inadimplente entra na fila com mensagem pronta",
        title: "WhatsApp",
        rows: [],
        bubble: "Olá! Identificamos a mensalidade do seu plano em aberto. Quer que eu envie o Pix para regularizar?",
        done: "Carteirinha com QR Code do associado",
      },
    ],
  },
  {
    id: "cadeira",
    href: "https://barbearia.primexsistemas.com",
    name: "Cadeira Cheia",
    audience: {
      pt: "Agenda online da barbearia, com acesso por papel",
      es: "Agenda en línea de la barbería, con acceso por rol",
      en: "Online booking for barbershops, with role-based access",
    },
    header: "#111111",
    steps: [
      {
        caption: "O cliente abre o link da barbearia no celular",
        title: "Barbearia Exemplo",
        rows: [
          { label: "Corte", value: "R$ 40" },
          { label: "Corte + barba", value: "R$ 65" },
          { label: "Barba", value: "R$ 35" },
        ],
        cta: "Agendar horário",
      },
      {
        caption: "Escolhe barbeiro e horário livre, sem ligar",
        title: "Escolha o horário",
        rows: [
          { label: "09:00", tag: "ocupado", tone: "red" },
          { label: "10:30", tag: "livre", tone: "green" },
          { label: "11:15", tag: "livre", tone: "green" },
          { label: "14:00", tag: "livre", tone: "green" },
        ],
        cta: "Confirmar 10:30",
      },
      {
        caption: "Confirmação e lembrete prontos para enviar pelo WhatsApp",
        title: "WhatsApp",
        rows: [],
        bubble: "Horário confirmado: corte + barba, amanhã às 10:30. Qualquer mudança, chama aqui!",
        done: "Agendamento confirmado",
      },
      {
        caption: "Cada um entra só no que é seu",
        title: "Acesso por papel",
        rows: [
          { label: "Dono", value: "Administrador" },
          { label: "Barbeiro", value: "Só a própria agenda" },
          { label: "Cliente", value: "Área por link privado" },
        ],
        done: "Acesso separado por papel",
      },
    ],
  },
  {
    id: "agenda",
    href: "https://agenda.primexsistemas.com",
    name: "Agenda Online",
    audience: {
      pt: "Salão, clínica, estética, oficina e pet shop",
      es: "Salón, clínica, estética, taller y pet shop",
      en: "Salons, clinics, aesthetics, workshops and pet shops",
    },
    header: "#17394e",
    steps: [
      {
        caption: "A linha do dia mostra todos os horários",
        title: "Linha do Dia",
        rows: [
          { label: "08:00 · Cliente de exemplo", tag: "confirmado", tone: "green" },
          { label: "09:30 · Cliente de exemplo", tag: "confirmado", tone: "green" },
          { label: "11:00", tag: "livre", tone: "amber" },
        ],
        cta: "Novo agendamento",
      },
      {
        caption: "O cliente marca sozinho pelo link",
        title: "Marcar horário",
        rows: [
          { label: "Serviço", value: "Consulta" },
          { label: "Profissional", value: "Equipe" },
          { label: "Horário", value: "11:00", tag: "livre", tone: "green" },
        ],
        cta: "Confirmar",
      },
      {
        caption: "Lembrete pronto para enviar pelo WhatsApp ajuda a faltar menos",
        title: "WhatsApp",
        rows: [],
        bubble: "Lembrete: seu horário é amanhã às 11:00. Responda CONFIRMO para manter.",
        done: "Cliente confirmou",
      },
    ],
  },
  {
    id: "crm",
    href: "/contato",
    name: "CRM PrimeX",
    audience: {
      pt: "Prospecção local sem spam — versão multi-empresa em preparação, lista de abertura",
      es: "Prospección local sin spam — versión multiempresa en preparación, lista de apertura",
      en: "Local prospecting without spam — multi-company version in preparation, opening list",
    },
    header: "#0a2e1f",
    steps: [
      {
        caption: "A fila do dia traz só quem vale abordar",
        title: "Fila do dia",
        rows: [
          { label: "Oficina de exemplo", tag: "WhatsApp", tone: "green" },
          { label: "Pet shop de exemplo", tag: "WhatsApp", tone: "green" },
          { label: "Clínica de exemplo", tag: "standby", tone: "amber" },
        ],
        cta: "Abrir abordagem",
      },
      {
        caption: "Cada nicho tem seu vídeo: dor e solução",
        title: "Vídeo do nicho",
        rows: [
          { label: "Oficina / auto center", tag: "vídeo próprio", tone: "green" },
          { label: "Sem vídeo genérico", tag: "regra", tone: "dark" },
        ],
        cta: "Baixar vídeo",
      },
      {
        caption: "Resposta pronta de amostra, sem venda forçada",
        title: "Resposta pronta",
        rows: [],
        bubble: "Posso te mandar uma amostra grátis de como ficaria? Se não fizer sentido, sem problema.",
        done: "Você confere e envia, uma tentativa",
      },
    ],
  },
]

const UI: Record<Lang, { eyebrow: string; title: string; sub: string; note: string; tap: string; links: string }> = {
  pt: {
    eyebrow: "Pequena demonstração",
    title: "Uma pequena demonstração.",
    sub: "Isto é só uma demonstração ilustrativa, com dados de exemplo — não são as telas reais dos aplicativos. Para olhar cada produto mais a fundo, use os links abaixo.",
    note: "Demonstração ilustrativa: telas simplificadas e dados fictícios, só para dar a ideia do fluxo.",
    tap: "Toque na tela para avançar",
    links: "Ver mais a fundo:",
  },
  es: {
    eyebrow: "Pequeña demostración",
    title: "Una pequeña demostración.",
    sub: "Esto es solo una demostración ilustrativa, con datos de ejemplo — no son las pantallas reales de las aplicaciones. Para ver cada producto en detalle, usa los enlaces de abajo.",
    note: "Demostración ilustrativa: pantallas simplificadas y datos ficticios, solo para mostrar la idea del flujo.",
    tap: "Toca la pantalla para avanzar",
    links: "Ver en detalle:",
  },
  en: {
    eyebrow: "Small demo",
    title: "A small demonstration.",
    sub: "This is only an illustrative demo with sample data — these are not the actual app screens. To look at each product in depth, use the links below.",
    note: "Illustrative demo: simplified screens and fictional data, just to show the idea of the flow.",
    tap: "Tap the screen to advance",
    links: "See in depth:",
  },
}

const CAPTIONS: Record<string, [string, string]> = {
  "O painel mostra quem vence hoje e quem atrasou": ["El panel muestra quién vence hoy y quién se atrasó", "The dashboard shows who is due today and who is late"],
  "A cobrança abre pronta para você conferir e enviar no WhatsApp": ["El cobro se abre listo para que lo revises y lo envíes por WhatsApp", "The payment reminder opens ready for you to check and send on WhatsApp"],
  "A mensagem já vai escrita para você conferir e enviar": ["El mensaje ya va escrito para que lo revises y lo envíes", "The message is pre-written for you to check and send"],
  "Recebeu, marca no app e a carteira atualiza": ["Cobraste, lo marcas en la app y la cartera se actualiza", "Got paid, mark it in the app and the wallet updates"],
  "O cliente abre o link da barbearia no celular": ["El cliente abre el enlace de la barbería en el celular", "The client opens the barbershop link on their phone"],
  "Escolhe barbeiro e horário livre, sem ligar": ["Elige barbero y horario libre, sin llamar", "Picks barber and free slot, no phone call"],
  "Confirmação e lembrete prontos para enviar pelo WhatsApp": ["Confirmación y recordatorio listos para enviar por WhatsApp", "Confirmation and reminder ready to send on WhatsApp"],
  "A linha do dia mostra todos os horários": ["La línea del día muestra todos los horarios", "The day timeline shows every appointment"],
  "O cliente marca sozinho pelo link": ["El cliente reserva solo desde el enlace", "The client books alone through the link"],
  "Lembrete pronto para enviar pelo WhatsApp ajuda a faltar menos": ["El recordatorio listo para enviar por WhatsApp ayuda a faltar menos", "A ready-to-send WhatsApp reminder helps reduce no-shows"],
  "A fila do dia traz só quem vale abordar": ["La fila del día trae solo a quien vale abordar", "The daily queue brings only worthwhile leads"],
  "Cada nicho tem seu vídeo: dor e solução": ["Cada nicho tiene su video: dolor y solución", "Each niche has its own video: pain and solution"],
  "Resposta pronta de amostra, sem venda forçada": ["Respuesta lista de muestra, sin venta forzada", "Ready sample reply, no forced selling"],
  "Associados, contratos e dependentes num sistema só": ["Asociados, contratos y dependientes en un solo sistema", "Members, contracts and dependents in one system"],
  "Ordem de serviço, capela e estoque na mesma tela": ["Orden de servicio, capilla y stock en la misma pantalla", "Service order, chapel and stock on the same screen"],
  "Cobrança Pix, boleto e carnê na conta da funerária": ["Cobro Pix, boleto y carnê en la cuenta de la funeraria", "Pix, boleto and carnê billing into the funeral home's account"],
  "Inadimplente entra na fila com mensagem pronta": ["El moroso entra en la fila con mensaje listo", "Overdue members enter the queue with a ready message"],
}

const STEP_MS = 3000

export default function ProofSection() {
  const [lang, setLangState] = useState<Lang>("pt")
  const [productIdx, setProductIdx] = useState(0)
  const [stepIdx, setStepIdx] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [inView, setInView] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const product = PRODUCTS[productIdx]
  const step = product.steps[stepIdx]
  const ui = UI[lang]

  useEffect(() => {
    setLangState(detectLang())
    const onLang = (e: Event) => setLangState((e as CustomEvent<Lang>).detail)
    window.addEventListener(LANG_EVENT, onLang)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false)
    return () => window.removeEventListener(LANG_EVENT, onLang)
  }, [])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!playing || !inView) return
    const id = window.setTimeout(() => {
      if (stepIdx + 1 < product.steps.length) setStepIdx(stepIdx + 1)
      else {
        setProductIdx((productIdx + 1) % PRODUCTS.length)
        setStepIdx(0)
      }
    }, STEP_MS)
    return () => window.clearTimeout(id)
  }, [playing, inView, stepIdx, productIdx, product.steps.length])

  const pickProduct = (i: number) => {
    setProductIdx(i)
    setStepIdx(0)
  }
  const advance = () => {
    if (stepIdx + 1 < product.steps.length) setStepIdx(stepIdx + 1)
    else pickProduct((productIdx + 1) % PRODUCTS.length)
  }

  return (
    <section ref={sectionRef} className="bg-primex-white" aria-label={ui.eyebrow}>
      <div className="mx-auto max-w-[1200px] px-4 pb-10 md:px-6 md:pb-28">
        <div className="overflow-hidden rounded-[28px] bg-primex-black px-5 py-7 md:rounded-[32px] md:px-14 md:py-16 text-primex-white">
          <div className="grid min-w-0 items-center gap-6 md:gap-12 md:gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primex-green">{ui.eyebrow}</p>
              <h2 className="mt-3 font-display text-3xl md:mt-4 md:text-5xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
                {ui.title}
              </h2>
              <p className="mt-3 max-w-md text-[15px] md:mt-5 md:text-[17px] leading-relaxed text-primex-gray-300">{ui.sub}</p>

              <div className="mt-6 grid auto-rows-fr grid-cols-2 gap-2 md:mt-8 md:flex md:flex-wrap" role="tablist" aria-label={ui.eyebrow}>
                {PRODUCTS.map((p, i) => (
                  <button
                    key={p.id}
                    role="tab"
                    aria-selected={i === productIdx}
                    onClick={() => pickProduct(i)}
                    className={`${i===PRODUCTS.length-1?'col-span-2 md:col-span-1 ':''}flex h-full min-h-[56px] w-full items-center justify-center rounded-2xl px-3 py-2 text-center text-sm leading-tight md:min-h-[52px] md:w-auto md:rounded-full md:px-5 md:text-[15px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primex-green ${
                      i === productIdx
                        ? "bg-primex-green text-primex-black"
                        : "bg-primex-gray-900 text-primex-white hover:bg-primex-gray-800"
                    }`}
                  >
                    {p.name}
                  </button>
                ))}
              </div>

              <p className="mt-4 text-sm font-semibold text-primex-green md:mt-6 md:text-[15px]">{product.audience[lang]}</p>
              <p key={`${product.id}-${stepIdx}`} className="px-proof-caption mt-1 max-w-md text-lg md:mt-2 md:min-h-[56px] md:text-xl font-bold leading-snug">
                {lang === "pt" ? step.caption : CAPTIONS[step.caption]?.[lang === "es" ? 0 : 1] ?? step.caption}
              </p>
              <p className="mt-3 text-[13px] text-primex-gray-400 md:mt-4 md:text-sm">{ui.note}</p>
              <p className="mt-4 hidden text-sm font-bold text-primex-white md:mt-6 md:block">{ui.links}</p>
              <ul className="mt-1 hidden gap-x-5 overflow-x-auto md:flex md:mt-2 md:flex-wrap md:gap-y-2 md:overflow-visible">
                {PRODUCTS.map((p) => (
                  <li key={p.id}>
                    <a href={p.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 shrink-0 items-center text-sm md:min-h-[48px] md:text-[15px] font-bold text-primex-green underline underline-offset-4">
                      {p.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mx-auto w-full min-w-0 max-w-[300px] md:max-w-[360px]">
              {/* Barra de progresso estilo stories */}
              <div className="mb-3 flex items-center gap-2">
                {product.steps.map((s, i) => (
                  <button
                    key={s.caption}
                    aria-label={`${product.name} ${i + 1}`}
                    onClick={() => setStepIdx(i)}
                    className="flex h-11 flex-1 items-center"
                  >
                    <span className="block h-1.5 w-full overflow-hidden rounded-full bg-primex-gray-800">
                      <span
                        key={i === stepIdx && playing && inView ? `run-${productIdx}-${stepIdx}` : `idle-${i}`}
                        className="block h-full rounded-full bg-primex-green"
                        style={{
                          width: i < stepIdx ? "100%" : i === stepIdx ? undefined : "0%",
                          animation:
                            i === stepIdx && playing && inView
                              ? `px-proof-progress ${STEP_MS}ms linear forwards`
                              : undefined,
                        }}
                      />
                    </span>
                  </button>
                ))}
                <button
                  onClick={() => setPlaying(!playing)}
                  aria-label={playing ? "Pause" : "Play"}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primex-gray-900 text-primex-white"
                >
                  {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
                </button>
              </div>

              {/* Celular com tela ilustrativa da demonstração */}
              <button
                onClick={advance}
                aria-label={ui.tap}
                className="px-proof-phone block w-full cursor-pointer overflow-hidden rounded-[36px] border-[6px] border-primex-gray-900 bg-[#f4f6f4] text-left shadow-2xl"
              >
                <span className="block px-5 pb-4 pt-5 text-white" style={{ background: product.header }}>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-primex-green">
                    {product.name}
                  </span>
                  <span className="mt-1 block font-display text-xl font-extrabold">{step.title}</span>
                </span>
                <span key={`${product.id}-${stepIdx}`} className="px-proof-screen block min-h-[205px] px-3 py-3 md:min-h-[300px] md:min-h-[300px] md:px-4 md:py-4">
                  {step.bubble ? (
                    <span className="px-proof-row block max-w-[88%] rounded-2xl rounded-tl-md bg-[#dcf8c6] px-4 py-3 text-[15px] leading-relaxed text-primex-black shadow-sm">
                      {step.bubble}
                    </span>
                  ) : null}
                  <span className="block space-y-2.5">
                    {step.rows.map((row, i) => (
                      <span
                        key={row.label}
                        className="px-proof-row flex items-center gap-3 rounded-2xl bg-white px-3.5 py-3 md:px-4 md:py-3.5 shadow-sm"
                        style={{ animationDelay: `${i * 0.14}s` }}
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block break-words text-[15px] font-bold leading-snug text-primex-black">{row.label}</span>
                          {row.tag ? (
                            <span
                              className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-bold ${
                                row.tone === "red"
                                  ? "bg-red-100 text-red-700"
                                  : row.tone === "amber"
                                    ? "bg-amber-100 text-amber-800"
                                    : row.tone === "dark"
                                      ? "bg-primex-black text-primex-white"
                                      : "bg-[#e7f6ee] text-primex-green-text"
                              }`}
                            >
                              {row.tag}
                            </span>
                          ) : null}
                        </span>
                        {row.value ? (
                          <span className="shrink-0 whitespace-nowrap text-right text-[15px] font-extrabold leading-snug text-primex-black">{row.value}</span>
                        ) : null}
                      </span>
                    ))}
                  </span>
                  {step.done ? (
                    <span className="px-proof-row mt-4 flex items-center gap-2 rounded-2xl bg-[#e7f6ee] px-4 py-3 text-[15px] font-bold text-primex-green-text">
                      <Check size={18} aria-hidden="true" /> {step.done}
                    </span>
                  ) : null}
                  {step.cta ? (
                    <span className="px-proof-cta mt-4 flex min-h-[52px] items-center justify-center gap-1 rounded-2xl bg-[#0a7a4b] px-4 text-[16px] font-bold text-white">
                      {step.cta} <ChevronRight size={18} aria-hidden="true" />
                    </span>
                  ) : null}
                </span>
              </button>
              <p className="mt-3 text-center text-sm text-primex-gray-400">{ui.tap}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
