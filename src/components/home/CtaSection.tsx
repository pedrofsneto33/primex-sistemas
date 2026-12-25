import Link from "next/link"
import { MessageCircle } from "lucide-react"
import { whatsappLink } from "@/data/site"

export default function CtaSection() {
  return (
    <section className="bg-primex-white text-primex-ink">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-28">
        <div className="rounded-[32px] bg-primex-black px-8 py-14 text-primex-white md:px-16 md:py-20">
          <h2 className="max-w-2xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
            Vamos resolver <span className="text-primex-green">juntos.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-primex-gray-300 md:text-lg">
            Chama no WhatsApp e conta como você cobra, agenda ou vende hoje. A gente responde com o produto certo para o seu caso — ou diz, com franqueza, se não é para você.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href={whatsappLink("Olá! Vim pelo site da PrimeX Sistemas e quero sair do caderno e da planilha.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-primex-green px-8 text-base font-bold text-primex-black transition-colors hover:bg-primex-green-hover"
            >
              <MessageCircle size={20} aria-hidden="true" />
              Falar no WhatsApp
            </a>
            <Link
              href="/contato"
              className="inline-flex min-h-[52px] items-center justify-center rounded-full border-2 border-primex-white bg-transparent px-8 text-base font-bold text-primex-white transition-colors hover:bg-primex-white/10"
            >
              Contar meu caso
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
