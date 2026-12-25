import { Mail } from "lucide-react"
import { site } from "@/data/site"
import { founderPhoto } from "@/data/founder-photo"

export function FounderSection() {
  return (
    <section className="bg-primex-white">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-28">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primex-green-text">Quem está por trás</p>
        <h2 className="mt-4 max-w-2xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
          Cada projeto passa <span className="text-primex-green-text">pelas mãos dele.</span>
        </h2>
        <div className="mt-12 flex max-w-3xl flex-col gap-8 rounded-[28px] border border-primex-line bg-primex-surface p-8 sm:flex-row sm:items-start md:p-10">
          <img
            src={founderPhoto}
            alt="Pedro, fundador da Primex Sistemas"
            width={800}
            height={1000}
            loading="lazy"
            className="h-56 w-44 shrink-0 rounded-[24px] border border-primex-line object-cover object-top sm:h-60 sm:w-48"
          />
          <div>
            <h3 className="font-display text-3xl font-extrabold tracking-tight">Pedro</h3>
            <p className="mt-2 text-sm font-bold text-primex-green-text">Fundador · Engenharia de Software e IA</p>
            <p className="mt-4 text-[15px] leading-relaxed text-primex-gray-700">
              Desenvolve sistemas sob medida e soluções com inteligência artificial, da ideia ao deploy.
              Cada projeto da Primex passa pelas mãos dele.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-primex-ink underline decoration-primex-green decoration-2 underline-offset-4 transition-colors hover:text-primex-green-text"
            >
              <Mail size={18} aria-hidden="true" />
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
