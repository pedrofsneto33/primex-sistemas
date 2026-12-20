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
}

export interface Case {
  id: string
  title: string
  client: string
  description: string
  category: Category
  image: string
  technologies: string[]
  result: string
  slug: string
  video?: string
  gallery?: string[]
}

export interface TeamMember {
  id: string
  name: string
  role: string
  image: string
  bio?: string
  social?: {
    linkedin?: string
    github?: string
    twitter?: string
    dribbble?: string
    email?: string
    instagram?: string
  }
}

export interface Testimonial {
  id: string
  name: string
  company: string
  role: string
  content: string
  rating: number
}

export interface Value {
  id: string
  title: string
  description: string
  icon: string
}
