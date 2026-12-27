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
      <div className="mx-auto max-w-[1200px] px-5 py-10 md:px-6 md:py-28">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primex-green-text">Como funciona</p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-extrabold md:text-5xl leading-[1.05] tracking-tight md:text-5xl">
          Da conversa ao sistema rodando, em <span className="text-primex-green-text">três passos.</span>
        </h2>

        <ol className="mt-8 grid gap-3 md:mt-12 md:gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.number} className="grid grid-cols-[2.5rem_1fr] gap-x-4 rounded-[24px] bg-primex-surface p-5 md:block md:rounded-[28px] md:p-10">
              <span className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-primex-green font-display text-xl font-extrabold text-primex-black">
                {step.number}
              </span>
              <h3 className="mt-1.5 font-display text-xl md:mt-6 md:mt-6 md:text-2xl font-extrabold tracking-tight">{step.title}</h3>
              <p className="col-start-2 mt-1 text-sm md:mt-3 md:text-[16px] md:mt-3 md:text-[16px] leading-relaxed text-primex-gray-700">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
