"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Send, Loader2, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import Link from "next/link"
import { whatsappLink } from "@/data/site"
import { detectLang, translateText } from "@/lib/i18n"

const contactSchema = z.object({
  name: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
  email: z.union([z.literal(""), z.string().email("E-mail inválido")]),
  company: z.string().optional(),
  phone: z.string().refine((v) => v.replace(/\D/g, "").length >= 10, "Informe o WhatsApp com DDD"),
  service: z.string().min(1, "Selecione um serviço"),
  message: z.string().min(10, "Mensagem deve ter pelo menos 10 caracteres"),
  consent: z.boolean().refine((v) => v === true, {
    message: "É necessário concordar para enviar a mensagem",
  }),
})

type ContactFormData = z.infer<typeof contactSchema>

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", company: "", phone: "", service: "", message: "", consent: false },
  })

  const serviceValue = watch("service")

  const serviceLabels: Record<string, string> = {
    web: "Desenvolvimento Web",
    mobile: "Aplicativos Mobile",
    sistemas: "Sistemas Sob Medida",
    ia: "IA & Automação",
    outro: "Outro / Consultoria",
  }

  // Sem backend de e-mail: a mensagem é montada e aberta no WhatsApp da Primex.
  const onSubmit = (data: ContactFormData) => {
    setIsSubmitting(true)
    const lang = detectLang()
    const label = (pt: string) => translateText(pt, lang) ?? pt
    const greeting =
      lang === "es"
        ? "¡Hola! Vine por el formulario del sitio de Primex Sistemas."
        : lang === "en"
          ? "Hello! I came from the Primex Sistemas website form."
          : "Olá! Vim pelo formulário do site da Primex Sistemas."
    const service = serviceLabels[data.service] ?? data.service
    const text = [
      greeting,
      `${label("Nome")}: ${data.name}`,
      data.email ? `${label("E-mail")}: ${data.email}` : null,
      `WhatsApp: ${data.phone}`,
      data.company ? `${label("Empresa")}: ${data.company}` : null,
      `${label("Serviço")}: ${label(service)}`,
      "",
      data.message,
    ]
      .filter((line) => line !== null)
      .join("\n")
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer")
    setIsSubmitting(false)
    setIsSuccess(true)
    reset()
    setTimeout(() => setIsSuccess(false), 8000)
  }

  return (
    <div className="rounded-[28px] border border-primex-line bg-primex-white p-8 shadow-[0_1px_2px_rgb(10_10_10/0.04)] md:p-10">
        {isSuccess ? (
          <div className="space-y-4 py-12">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primex-green-soft text-primex-green-text">
              <CheckCircle2 size={40} aria-hidden="true" />
            </div>
            <h3 className="font-display text-3xl font-extrabold tracking-tight">
              Quase lá!
            </h3>
            <p className="max-w-md text-[15px] leading-relaxed text-primex-gray-700">
              Abrimos o WhatsApp com a sua mensagem pronta. É só tocar em enviar. Se preferir, escreva para o nosso e-mail.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <Label htmlFor="name" className="mb-2 block text-sm font-semibold text-primex-ink">
                Nome completo *
              </Label>
              <Input
                id="name"
                placeholder="Seu nome"
                {...register("name")}
                className="min-h-[52px] rounded-2xl border-primex-line bg-primex-white px-4 text-base text-primex-ink placeholder:text-primex-gray-500 focus-visible:ring-primex-green"
              />
              {errors.name && (
                <p className="mt-1.5 text-sm font-medium text-red-700">{errors.name.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="email" className="mb-2 block text-sm font-semibold text-primex-ink">
                  E-mail (opcional)
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu.email@empresa.com"
                  {...register("email")}
                  className="min-h-[52px] rounded-2xl border-primex-line bg-primex-white px-4 text-base text-primex-ink placeholder:text-primex-gray-500 focus-visible:ring-primex-green"
                />
                {errors.email && (
                  <p className="mt-1.5 text-sm font-medium text-red-700">{errors.email.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="phone" className="mb-2 block text-sm font-semibold text-primex-ink">
                  WhatsApp *
                </Label>
                <Input
                  id="phone"
                  placeholder="(86) 99999-9999"
                  type="tel"
                  {...register("phone")}
                  className="min-h-[52px] rounded-2xl border-primex-line bg-primex-white px-4 text-base text-primex-ink placeholder:text-primex-gray-500 focus-visible:ring-primex-green"
                />
                {errors.phone && (
                  <p className="mt-1.5 text-sm font-medium text-red-700">{errors.phone.message}</p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="company" className="mb-2 block text-sm font-semibold text-primex-ink">
                Empresa
              </Label>
              <Input
                id="company"
                placeholder="Nome da sua empresa"
                {...register("company")}
                className="min-h-[52px] rounded-2xl border-primex-line bg-primex-white px-4 text-base text-primex-ink placeholder:text-primex-gray-500 focus-visible:ring-primex-green"
              />
            </div>

            <div>
              <Label htmlFor="service" className="mb-2 block text-sm font-semibold text-primex-ink">
                Serviço de interesse *
              </Label>
              <Select
                value={serviceValue}
                onValueChange={(v) => setValue("service", v, { shouldValidate: true })}
              >
                <SelectTrigger className="min-h-[52px] w-full rounded-2xl border-primex-line bg-primex-white px-4 text-base text-primex-ink focus:ring-primex-green">
                  <SelectValue placeholder="Selecione um serviço..." />
                </SelectTrigger>
                <SelectContent className="border-primex-line bg-primex-white text-primex-ink">
                  <SelectItem value="web">Desenvolvimento Web</SelectItem>
                  <SelectItem value="mobile">Aplicativos Mobile</SelectItem>
                  <SelectItem value="sistemas">Sistemas Sob Medida</SelectItem>
                  <SelectItem value="ia">IA & Automação</SelectItem>
                  <SelectItem value="outro">Outro / Consultoria</SelectItem>
                </SelectContent>
              </Select>
              {errors.service && (
                <p className="mt-1.5 text-sm font-medium text-red-700">{errors.service.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="message" className="mb-2 block text-sm font-semibold text-primex-ink">
                Mensagem / Detalhes do Projeto *
              </Label>
              <textarea
                id="message"
                rows={5}
                placeholder="Descreva seu projeto ou necessidade..."
                {...register("message")}
                className="flex w-full rounded-2xl border border-primex-line bg-primex-white px-4 py-3 text-base text-primex-ink placeholder:text-primex-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primex-green focus-visible:ring-offset-2 ring-offset-primex-white disabled:cursor-not-allowed disabled:opacity-50"
              />
              {errors.message && (
                <p className="mt-1.5 text-sm font-medium text-red-700">{errors.message.message}</p>
              )}
            </div>

            <div>
              <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm leading-relaxed text-primex-gray-700">
                <input
                  type="checkbox"
                  {...register("consent")}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-[#007A33]"
                />
                <span>
                  Concordo em compartilhar estes dados para receber retorno sobre o meu contato,
                  conforme a{" "}
                  <Link href="/privacidade" className="font-semibold text-primex-green-text underline decoration-primex-green decoration-2 underline-offset-4">
                    Política de Privacidade
                  </Link>
                  . *
                </span>
              </label>
              {errors.consent && (
                <p className="mt-1.5 text-sm font-medium text-red-700">{errors.consent.message}</p>
              )}
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="min-h-[52px] w-full rounded-full bg-primex-green text-base font-bold text-primex-black transition-colors hover:bg-primex-green-hover"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Abrindo WhatsApp...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-5 w-5" />
                  Enviar pelo WhatsApp
                </>
              )}
            </Button>
          </form>
        )}
    </div>
  )
}
