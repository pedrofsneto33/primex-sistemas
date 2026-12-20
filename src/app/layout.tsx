import type { Metadata } from "next"
import Script from "next/script"
import { Sora, Inter_Tight } from "next/font/google"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Navbar } from "@/components/shared/Navbar"
import { Footer } from "@/components/shared/Footer"
import { WhatsAppButton } from "@/components/shared/WhatsAppButton"
import { CookieBanner } from "@/components/shared/CookieBanner"
import "./globals.css"

// Fontes do Google via next/font (hospedadas no Vercel, zero FOIT)
const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
})

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
  weight: ["400", "500", "600", "700"],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://primexsistemas.com"),
  title: "Primex Sistemas — Soluções Inteligentes",
  description:
    "PrimeX Credores, EternityOS, Presença Local PrimeX, CRM de prospecção e sistemas sob medida para transformar seu negócio.",
  keywords: [
    "desenvolvimento de software",
    "soluções inteligentes",
    "web",
    "mobile",
    "sistemas sob medida",
    "IA",
    "automação",
    "PrimeX Credores",
    "EternityOS",
    "presença local",
    "CRM",
    "prospecção",
  ],
  authors: [{ name: "Primex Sistemas" }],
  creator: "Primex Sistemas",
  verification: {
    google: "ta9MWMA6OfyrcWI3zaewPviM6O8SgfJRr9ylI4REg8I",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://primexsistemas.com",
    siteName: "Primex Sistemas Ltda",
    title: "Primex Sistemas — Soluções Inteligentes",
    description:
      "Produtos próprios e sistemas sob medida para cobrar melhor, gerir com controle e vender todos os dias.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Primex Sistemas — Soluções Inteligentes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Primex Sistemas — Soluções Inteligentes",
    description:
      "Produtos próprios e sistemas sob medida para cobrar melhor, gerir com controle e vender todos os dias.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="pt-BR"
      className={`${sora.variable} ${interTight.variable}`}
    >
      <head>
        <meta name="theme-color" content="#0A0A0A" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
      document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
      });
      document.addEventListener('selectstart', function(e) {
        // Permite seleção em inputs e textareas
        if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
          e.preventDefault();
        }
      });
      document.addEventListener('keydown', function(e) {
        // Bloqueia Ctrl+C, Ctrl+U, F12
        if (
          (e.ctrlKey && (e.key === 'c' || e.key === 'u')) ||
          e.key === 'F12'
        ) {
          e.preventDefault();
        }
      });
    `,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-primex-black text-primex-white antialiased">
        <Script
          id="ld-json-organization"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Primex Sistemas",
              legalName: "PRIMEX SISTEMAS LTDA",
              url: "https://primexsistemas.com",
              logo: "https://primexsistemas.com/brand/logo-horizontal-verde-preto.svg",
              description:
                "Empresa de desenvolvimento de software e soluções inteligentes, atendendo todo o Brasil. Produtos: PrimeX Credores, EternityOS, Presença Local PrimeX e CRM de prospecção.",
              email: "pedrofsneto33@gmail.com",
              telephone: "+55-86-98811-7925",
              taxID: "55.536.885/0001-30",
              foundingDate: "2018",
              address: {
                "@type": "PostalAddress",
                addressCountry: "BR",
              },
              areaServed: {
                "@type": "Country",
                name: "Brasil",
              },
              sameAs: [
                "https://instagram.com/primexsistemas",
                "https://github.com/pedrofsneto33/primex-sistemas",
              ],
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+55-86-98811-7925",
                contactType: "customer service",
                areaServed: "BR",
                availableLanguage: ["Portuguese"],
              },
            }),
          }}
        />
        <Script
          id="ld-json-localbusiness"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "@id": "https://primexsistemas.com/#localbusiness",
              name: "Primex Sistemas",
              image:
                "https://primexsistemas.com/brand/logo-horizontal-verde-preto.svg",
              url: "https://primexsistemas.com",
              telephone: "+55-86-98811-7925",
              email: "pedrofsneto33@gmail.com",
              priceRange: "$$",
              address: {
                "@type": "PostalAddress",
                addressCountry: "BR",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: -5.08921,
                longitude: -42.8016,
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                  ],
                  opens: "09:00",
                  closes: "18:00",
                },
              ],
              sameAs: ["https://instagram.com/primexsistemas"],
            }),
          }}
        />
        <Script
          id="ld-json-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Primex Sistemas",
              url: "https://primexsistemas.com",
              publisher: {
                "@type": "Organization",
                name: "Primex Sistemas",
              },
            }),
          }}
        />
        <TooltipProvider>
          <Navbar />
          <main className="flex-1 pt-16">{children}</main>
          <Footer />
          <WhatsAppButton />
          <CookieBanner />
        </TooltipProvider>
      </body>
    </html>
  )
}