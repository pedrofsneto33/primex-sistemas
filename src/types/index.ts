// Tipos globais do projeto Primex Sistemas

export type Category = "produtos" | "web" | "mobile" | "sistemas" | "ia"

export interface Service {
  id: string
  title: string
  description: string
  icon: string
  slug: string
}

export interface Solution {
  id: string
  title: string
  description: string
  category: Category
  features: string[]
  icon: string
  slug: string
  price?: string
  ctaLabel?: string
  ctaHref?: string
  external?: boolean
  secondaryCtaLabel?: string
  secondaryCtaHref?: string
}

export interface Case {
  id: string
  title: string
  tag: string
  description: string
  category: Category
  technologies?: string[]
  image?: string
  imageAlt?: string
  url?: string
  ctaLabel?: string
  slug: string
}

export interface Value {
  id: string
  title: string
  description: string
  icon: string
}
