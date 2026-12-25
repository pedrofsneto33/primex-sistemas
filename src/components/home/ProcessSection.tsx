const steps = [
  {
    number: "1",
    title: "Conversa",
    text: "Você mostra como trabalha hoje — caderno, planilha ou sistema antigo. A gente aponta o que o produto pronto resolve e o que precisa ser sob medida.",
  },
  {
    number: "2",
    title: "Preço fechado",
    text: "Escopo, prazo e valor por escrito antes de começar. Você aprova sabendo quanto vai custar, sem surpresa no meio do caminho.",
  },
  {
    number: "3",
    title: "Sistema rodando",
    text: "Publicamos, ensinamos a usar e seguimos no suporte pelo WhatsApp, de segunda a sexta à tarde.",
  },
]

export default function ProcessSection() {
  return (
    <section className="bg-primex-white text-primex-ink">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-28">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primex-green-text">Como funciona</p>
        <h2 className="mt-4 max-w-2xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
          Da conversa ao sistema rodando, em <span className="text-primex-green-text">três passos.</span>
        </h2>

        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.number} className="rounded-[28px] bg-primex-surface p-8 md:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primex-green font-display text-xl font-extrabold text-primex-black">
                {step.number}
              </span>
              <h3 className="mt-6 font-display text-2xl font-extrabold tracking-tight">{step.title}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-primex-gray-700">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
