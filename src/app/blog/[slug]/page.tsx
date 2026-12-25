import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { getPostBySlug, posts, formatPostDate } from "@/data/posts"
import { site } from "@/data/site"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}
  return {
    title: `${post.title} — Primex Sistemas`,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      authors: ["Pedro — Primex Sistemas"],
    },
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    inLanguage: "pt-BR",
    author: { "@type": "Person", name: "Pedro", worksFor: { "@type": "Organization", name: site.name } },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  }

  return (
    <article className="bg-primex-white px-6 pb-16 pt-32 text-primex-ink md:pb-28 md:pt-40">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-3xl">
        <Link
          href="/blog"
          className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primex-gray-700 transition-colors hover:text-primex-green-text"
        >
          <ArrowLeft className="w-4 h-4" /> Voltar ao blog
        </Link>

        <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-primex-green-text">
          {formatPostDate(post.date)} · {post.readingTime}
        </p>
        <h1 className="mb-10 font-display text-4xl font-extrabold leading-[1.08] tracking-tight md:text-[52px]">
          {post.title}
        </h1>

        <div className="space-y-6 text-[17px] leading-[1.7] text-primex-gray-700">
          {post.body.map((block, i) =>
            block.type === "h2" ? (
              <h2 key={i} className="pt-6 font-display text-3xl font-extrabold tracking-tight text-primex-ink">
                {block.text}
              </h2>
            ) : (
              <p key={i}>{block.text}</p>
            )
          )}
        </div>

        <p className="mt-10 text-primex-gray-700">— Pedro, Primex Sistemas</p>

        <aside className="mt-12 border-t border-primex-line pt-8">
          <h2 className="mb-4 text-sm font-bold uppercase tracking-wider">
            Fontes
          </h2>
          <ul className="space-y-2 text-sm">
            {post.sources.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-primex-gray-700 underline decoration-primex-green decoration-2 underline-offset-4 transition-colors hover:text-primex-green-text"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <div className="mt-16 rounded-[32px] bg-primex-black px-8 py-12 text-primex-white md:px-12">
          <h2 className="max-w-xl font-display text-3xl font-extrabold leading-[1.08] tracking-tight md:text-4xl">
            Quer aplicar IA no seu negócio sem cair em modinha?
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-primex-gray-300">Vamos conversar sobre o seu caso.</p>
          <Link
            href="/contato"
            className="mt-8 inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-primex-green px-8 text-base font-bold text-primex-black transition-colors hover:bg-primex-green-hover"
          >
            Falar com a Primex <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}
