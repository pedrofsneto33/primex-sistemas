import type { Metadata } from "next"
import { site } from "@/data/site"

export const metadata: Metadata = {
  title: "Política de Privacidade — Primex Sistemas",
  description: "Como a Primex Sistemas trata os dados enviados pelo site, conforme a LGPD.",
  alternates: { canonical: "/privacidade" },
}

export default function PrivacyPage() {
  return (
    <section className="bg-primex-white px-6 pb-16 pt-32 text-primex-ink md:pb-28 md:pt-40">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primex-green-text">Privacidade</p>
        <h1 className="mt-6 font-display text-[40px] font-extrabold leading-[1.05] tracking-tight md:text-[52px]">
          Política de Privacidade
        </h1>
        <div className="mt-10 space-y-6 text-[17px] leading-[1.7] text-primex-gray-700">
          <p>Esta política explica como a {site.legalName} (CNPJ {site.cnpj}) trata os dados pessoais enviados por este site, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).</p>
          <h2 className="pt-6 font-display text-3xl font-extrabold tracking-tight text-primex-ink">Quais dados coletamos</h2>
          <p>Apenas os que você informa no formulário de contato: nome, WhatsApp, e-mail (opcional), empresa (opcional), serviço de interesse e mensagem.</p>
          <h2 className="pt-6 font-display text-3xl font-extrabold tracking-tight text-primex-ink">Para que usamos</h2>
          <p>Exclusivamente para responder ao seu contato e, se houver interesse, elaborar uma proposta. Não vendemos nem compartilhamos seus dados com terceiros para fins de marketing.</p>
          <h2 className="pt-6 font-display text-3xl font-extrabold tracking-tight text-primex-ink">Como o formulário funciona</h2>
          <p>Ao enviar o formulário, abrimos o WhatsApp com a sua mensagem preenchida. O envio acontece dentro do WhatsApp, sujeito aos termos e à política de privacidade da plataforma. Você também pode nos escrever diretamente por e-mail.</p>
          <h2 className="pt-6 font-display text-3xl font-extrabold tracking-tight text-primex-ink">Seus direitos</h2>
          <p>Você pode solicitar a confirmação do tratamento, acesso, correção ou exclusão dos seus dados, entre outros direitos previstos no art. 18 da LGPD, pelo e-mail <a href={`mailto:${site.email}`} className="font-semibold text-primex-green-text underline decoration-primex-green decoration-2 underline-offset-4">{site.email}</a>.</p>
          <h2 className="pt-6 font-display text-3xl font-extrabold tracking-tight text-primex-ink">Atualizações</h2>
          <p>Esta política pode ser atualizada. A versão vigente é sempre a publicada nesta página.</p>
        </div>
      </div>
    </section>
  )
}
