import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { posts, formatPostDate } from "@/data/posts"
import { PageHero } from "@/components/shared/PageHero"

export const metadata: Metadata = {
  title: "Blog — Primex Sistemas",
  description: "Artigos sobre inteligência artificial, software e tecnologia para negócios, em linguagem simples.",
  alternates: { canonical: "/blog" },
}

export default function BlogPage() {
  return (
    <div className="bg-primex-white text-primex-ink">
      <PageHero
        eyebrow="Blog"
        title={<>Tecnologia em <span className="text-primex-green-text">português claro</span></>}
        description="IA, software e o que isso muda nos negócios, sem jargão."
      />
      <section className="bg-primex-white">
        <div className="mx-auto max-w-[1200px] px-6 pb-16 md:pb-28">
          <div className="grid max-w-3xl gap-6">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group block rounded-[28px] border border-primex-line bg-primex-white p-8 shadow-[0_1px_2px_rgb(10_10_10/0.04)] transition-colors hover:border-primex-green"
              >
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-primex-green-text">
                  {formatPostDate(post.date)} · {post.readingTime}
                </p>
                <h2 className="mt-4 font-display text-[28px] font-extrabold leading-tight tracking-tight">
                  {post.title}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-primex-gray-700">{post.description}</p>
                <span className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primex-green-text">
                  Ler artigo <ArrowRight size={18} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
