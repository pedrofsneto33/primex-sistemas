import Link from "next/link"
import {
  Globe, Smartphone, Settings, Brain, Wallet, HeartHandshake,
  MapPin, TrendingUp, MessageCircle, CalendarCheck, Mic, Scissors, ReceiptText,
  ArrowUpRight, Check, Download, type LucideIcon,
} from "lucide-react"
import type { Solution } from "@/types"

const iconMap: Record<string, LucideIcon> = {
  Globe, Smartphone, Settings, Brain, Wallet, HeartHandshake, MapPin, TrendingUp, MessageCircle, CalendarCheck, Mic, Scissors, ReceiptText,
}

const categoryMap: Record<string, string> = {
  produtos: "Produto Primex",
  web: "Web",
  mobile: "Mobile",
  sistemas: "Sistemas",
  ia: "IA & Automação",
}

export function SolutionCard({ solution }: { solution: Solution }) {
  const IconComponent = iconMap[solution.icon] || Globe
  return (
    <article
      id={solution.slug}
      className="flex scroll-mt-24 flex-col rounded-[28px] border border-primex-line bg-primex-white p-8 shadow-[0_1px_2px_rgb(10_10_10/0.04)] transition-colors hover:border-primex-green"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primex-green-soft">
          <IconComponent size={24} strokeWidth={2} className="text-primex-green-text" aria-hidden="true" />
        </span>
        <span className="rounded-full bg-primex-green-soft px-3 py-1.5 text-xs font-bold text-primex-green-text">
          {categoryMap[solution.category] || solution.category}
        </span>
      </div>
      <h3 className="mt-6 font-display text-[28px] font-extrabold leading-tight tracking-tight">{solution.title}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-primex-gray-700">{solution.description}</p>
      <ul className="mt-6 space-y-2.5 border-t border-primex-line pt-6">
        {solution.features.map((feature) => (
          <li key={feature} className="flex gap-2 text-sm leading-relaxed text-primex-gray-700">
            <Check size={18} strokeWidth={2.5} className="mt-0.5 shrink-0 text-primex-green-text" aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-8">
        {solution.price && (
          <>
            <p className="font-display text-xl font-extrabold leading-snug tabular-nums">
              {solution.price.split("·")[0].trim()}
            </p>
            {solution.price.includes("·") && (
              <p className="mt-1 text-sm leading-relaxed text-primex-gray-700">
                {solution.price.split("·").slice(1).join("·").trim()}
              </p>
            )}
          </>
        )}
        {solution.ctaHref && solution.ctaLabel && (
          <Link
            href={solution.ctaHref}
            {...(solution.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="mt-5 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-primex-green px-6 text-sm font-bold text-primex-black transition-colors hover:bg-primex-green-hover"
          >
            {solution.ctaLabel}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        )}
        {solution.secondaryCtaHref && solution.secondaryCtaLabel && (
          <a
            href={solution.secondaryCtaHref}
            {...(solution.secondaryCtaHref.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 text-sm font-semibold text-primex-ink underline underline-offset-4 transition-colors hover:text-primex-green-text"
          >
            {solution.secondaryCtaHref.endsWith(".apk") ? <Download size={16} aria-hidden="true" /> : <ArrowUpRight size={16} aria-hidden="true" />}
            {solution.secondaryCtaLabel}
          </a>
        )}
      </div>
    </article>
  )
}
