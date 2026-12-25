import type { Metadata } from "next"
import { Inter, Plus_Jakarta_Sans } from "next/font/google"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Navbar } from "@/components/shared/Navbar"
import { Footer } from "@/components/shared/Footer"
import { WhatsAppButton } from "@/components/shared/WhatsAppButton"
import { site } from "@/data/site"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" })
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "PrimeX Sistemas — sua empresa sem caderno, sem planilha e sem retrabalho",
  description:
    "Sistemas prontos a partir de R$ 49/mês para cobrar, agendar e vender pelo WhatsApp. Se o pronto não couber na sua rotina, a gente faz sob medida. Empresa de Teresina, com CNPJ e 10 anos de experiência.",
  keywords: ["PrimeX Credores", "EternityOS", "presença local", "CRM", "prospecção", "sistema sob medida", "automação"],
  authors: [{ name: "Primex Sistemas" }],
  creator: "Primex Sistemas",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: site.url,
    siteName: "Primex Sistemas",
    title: "PrimeX Sistemas — sua empresa sem caderno, sem planilha e sem retrabalho",
    description:
      "Sistemas prontos a partir de R$ 49/mês para cobrar, agendar e vender pelo WhatsApp. E sob medida, o que a sua empresa pedir.",
  },
  twitter: {
    card: "summary_large_image",
    title: "PrimeX Sistemas — sua empresa sem caderno, sem planilha e sem retrabalho",
    description:
      "Sistemas prontos a partir de R$ 49/mês para cobrar, agendar e vender pelo WhatsApp. E sob medida, o que a sua empresa pedir.",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
}

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  email: site.email,
  telephone: site.phoneTel,
  address: { "@type": "PostalAddress", addressCountry: "BR" },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${jakarta.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
        <meta name="theme-color" content="#FFFFFF" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      </head>
      <body className="flex min-h-screen flex-col bg-primex-black font-sans text-primex-white antialiased">
        <TooltipProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
        </TooltipProvider>
      </body>
    </html>
  )
}
