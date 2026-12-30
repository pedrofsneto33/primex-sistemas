"use client"

import { motion, AnimatePresence } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { whatsappLink } from "@/data/site"

const WHATSAPP_MESSAGE = "Olá! Vim pelo site da Primex Sistemas e gostaria de saber mais sobre os serviços."

function WhatsAppIcon({ size = 28 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

export function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false)
  // No celular o botão fixo cobria texto/CTA durante a leitura
  // (revisão 26/12/2026): some enquanto rola e volta ao parar.
  const [scrolling, setScrolling] = useState(false)
  const [focused, setFocused] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolling(true)
      if (timer.current) clearTimeout(timer.current)
      timer.current = setTimeout(() => setScrolling(false), 900)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  // No celular, CTA largo parado na altura do botão flutuante ficava
  // com o canto coberto (revisão 28/12/2026): se o flutuante sobrepõe
  // um link grande visível do conteúdo, ele some até a rolagem tirar
  // o CTA da frente. Checagem periódica barata (poucos links).
  const [overCta, setOverCta] = useState(false)
  useEffect(() => {
    const check = () => {
      // Seletor por data-attribute, nunca pelo aria-label: o i18n traduz
      // o aria-label em ES/EN e o seletor antigo falhava, deixando o
      // flutuante sobre o CTA do card (print ES 390, 30/12/2026).
      const float = document.querySelector("a[data-whatsapp-float]")
      if (!float) return
      const a = float.getBoundingClientRect()
      let hit = false
      document.querySelectorAll("main a, .px-hero3d-phone").forEach((cta) => {
        if (hit) return
        const b = cta.getBoundingClientRect()
        if (b.width < 180 || b.height < 44 || b.bottom < 0 || b.top > window.innerHeight) return
        const ix = Math.min(a.right, b.right) - Math.max(a.left, b.left)
        const iy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)
        if (ix > 0 && iy > 0) hit = true
      })
      setOverCta(hit)
    }
    check()
    const id = setInterval(check, 400)
    window.addEventListener("resize", check)
    return () => {
      clearInterval(id)
      window.removeEventListener("resize", check)
    }
  }, [])

  const url = whatsappLink(WHATSAPP_MESSAGE)
  // Nunca esconder com foco de teclado: some ao rolar, mas quem
  // tabulou até o botão continua vendo e podendo acioná-lo.
  const hidden = (scrolling || overCta) && !showTooltip && !focused

  return (
    // Sem aria-hidden: o contêiner tem link focável e aria-hidden
    // com focável oculta o elemento focado da tecnologia assistiva.
    // `invisible` (visibility:hidden) tira da árvore de acessibilidade
    // e da ordem de tabulação só depois do fade, sem esse conflito.
    <div
      className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 md:bottom-6 md:right-6 z-50 flex items-end gap-3 transition-[opacity,transform,visibility] duration-300 motion-reduce:transition-none ${
        hidden
          ? "pointer-events-none invisible translate-y-3 opacity-0"
          : "visible opacity-100"
      }`}
    >
      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 10, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="hidden md:block mb-2 px-4 py-2.5 rounded-xl bg-primex-dark border border-primex-gray-800 text-primex-white text-sm shadow-lg shadow-primex-green/10 whitespace-nowrap relative"
          >
            Fale conosco pelo WhatsApp
            <span className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-3 h-3 bg-primex-dark border-r border-t border-primex-gray-800 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Botão */}
      <motion.a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Fale conosco pelo WhatsApp"
        data-whatsapp-float=""
        tabIndex={hidden ? -1 : undefined}
        onFocus={() => {
          setFocused(true)
          setScrolling(false)
        }}
        onBlur={() => setFocused(false)}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200, damping: 15 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        // Fundo escurecido (era #25D366): ícone branco sobre ele tinha
        // contraste ~1,98:1; #128C4B dá ~4,3:1 e o hover #0E7A3E
        // ~5,4:1, acima dos 3:1 de componente gráfico. O círculo
        // também contrasta >=3:1 com fundo claro e com fundo escuro.
        className="relative w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#128C4B] hover:bg-[#0E7A3E] flex items-center justify-center text-white shadow-lg shadow-[#128C4B]/40 transition-colors"
      >
        {/* Pulso: inset-2 (não inset-0) — o animate-ping dobra o
            tamanho e, colado na borda direita (right-6), estourava
            até ~11px para fora da tela no celular (24/12/2026).
            Decorativo (aria-hidden, sem focável) e desligado com
            prefers-reduced-motion. */}
        <span
          aria-hidden="true"
          className="absolute inset-2 rounded-full bg-[#128C4B] opacity-75 animate-ping motion-reduce:animate-none pointer-events-none"
        />
        <span className="relative z-10">
          <WhatsAppIcon size={28} />
        </span>
      </motion.a>
    </div>
  )
}
