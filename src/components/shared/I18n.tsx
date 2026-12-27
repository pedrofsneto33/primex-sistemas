"use client"

import { useEffect, useSyncExternalStore } from "react"
import {
  detectLang,
  isLang,
  setLang,
  translateText,
  LANG_EVENT,
  type Lang,
} from "@/lib/i18n"

const ATTRS = ["placeholder", "aria-label", "title", "alt"] as const
const HTML_LANG: Record<Lang, string> = { pt: "pt-BR", es: "es", en: "en" }

/**
 * Aplica a tradução sobre o DOM renderizado e observa mudanças
 * (troca de rota, filtro, menu, validação do formulário, portal do select).
 * Guarda sempre o texto original em português para voltar sem perda.
 */
export function I18n() {
  useEffect(() => {
    let lang: Lang = detectLang()
    const originalText = new WeakMap<Text, string>()
    const originalAttr = new WeakMap<Element, Map<string, string>>()
    const originalHref = new WeakMap<Element, string>()
    let applying = false

    const rememberAttr = (el: Element, attr: string, value: string) => {
      let map = originalAttr.get(el)
      if (!map) {
        map = new Map()
        originalAttr.set(el, map)
      }
      if (!map.has(attr)) map.set(attr, value)
      return map.get(attr) as string
    }

    const skip = (node: Node) => {
      const el = node instanceof Element ? node : node.parentElement
      return !!el?.closest("script, style, [data-no-translate]")
    }

    const applyText = (node: Text) => {
      if (skip(node)) return
      if (!originalText.has(node)) originalText.set(node, node.nodeValue ?? "")
      const original = originalText.get(node) as string
      const translated = translateText(original, lang)
      const next = translated ?? original
      // Preserva espaços das bordas do nó original (fragmentos de JSX).
      const lead = original.match(/^\s*/)?.[0] ?? ""
      const trail = original.match(/\s*$/)?.[0] ?? ""
      const value = translated ? `${lead}${next}${trail}` : original
      if (node.nodeValue !== value) node.nodeValue = value
    }

    const applyElement = (el: Element) => {
      if (skip(el)) return
      for (const attr of ATTRS) {
        const current = el.getAttribute(attr)
        if (current === null) continue
        const original = rememberAttr(el, attr, current)
        const next = translateText(original, lang) ?? original
        if (current !== next) el.setAttribute(attr, next)
      }
      // Mensagem pré-preenchida do WhatsApp acompanha o idioma.
      if (el instanceof HTMLAnchorElement && el.href.includes("wa.me/")) {
        if (!originalHref.has(el)) originalHref.set(el, el.href)
        const original = originalHref.get(el) as string
        try {
          const url = new URL(original)
          const message = url.searchParams.get("text")
          const translated = message ? translateText(message, lang) : null
          if (translated) url.searchParams.set("text", translated)
          if (el.href !== url.toString()) el.href = url.toString()
        } catch {
          // Link malformado fica como está.
        }
      }
    }

    const applyTree = (root: Node) => {
      applying = true
      try {
        if (root instanceof Text) applyText(root)
        if (root instanceof Element) applyElement(root)
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT)
        let node: Node | null
        while ((node = walker.nextNode())) {
          if (node instanceof Text) applyText(node)
          else if (node instanceof Element) applyElement(node)
        }
        document.documentElement.lang = HTML_LANG[lang]
        document.documentElement.dataset.lang = lang
        // O título original volta na próxima troca de rota; guarda no dataset.
        if (!document.documentElement.dataset.titlePt) {
          document.documentElement.dataset.titlePt = document.title
        }
        const originalTitle = document.documentElement.dataset.titlePt
        const nextTitle = translateText(originalTitle, lang) ?? originalTitle
        if (document.title !== nextTitle) document.title = nextTitle
      } finally {
        applying = false
      }
    }

    const observer = new MutationObserver((mutations) => {
      if (applying) return
      for (const mutation of mutations) {
        if (mutation.type === "characterData" && mutation.target instanceof Text) {
          // React trocou o texto: o novo valor vira o original em português,
          // salvo se for a nossa própria tradução já aplicada.
          const current = mutation.target.nodeValue ?? ""
          const known = originalText.get(mutation.target)
          if (known !== undefined && translateText(known, lang) === current.trim()) continue
          originalText.set(mutation.target, current)
          applyTree(mutation.target)
        }
        mutation.addedNodes.forEach((node) => {
          if (node instanceof Node && document.head.contains(node)) return
          applyTree(node)
        })
        if (mutation.type === "attributes" && mutation.target instanceof Element) {
          const attr = mutation.attributeName
          if (attr && (ATTRS as readonly string[]).includes(attr)) {
            const map = originalAttr.get(mutation.target)
            const current = mutation.target.getAttribute(attr) ?? ""
            if (map && translateText(map.get(attr) ?? "", lang) === current) continue
            map?.delete(attr)
            applyElement(mutation.target)
          }
        }
      }
      // Título muda na navegação sem passar pelo body.
      const currentTitle = document.title
      const storedTitle = document.documentElement.dataset.titlePt
      if (storedTitle && currentTitle !== storedTitle && translateText(storedTitle, lang) !== currentTitle) {
        document.documentElement.dataset.titlePt = currentTitle
        applyTree(document.body)
      }
    })

    const onLangChange = (event: Event) => {
      const next = (event as CustomEvent<Lang>).detail
      if (!isLang(next) || next === lang) {
        if (isLang(next)) applyTree(document.body)
        return
      }
      lang = next
      applyTree(document.body)
    }

    window.addEventListener(LANG_EVENT, onLangChange)
    applyTree(document.body)
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: [...ATTRS],
    })
    observer.observe(document.head, { childList: true, subtree: true, characterData: true })

    return () => {
      window.removeEventListener(LANG_EVENT, onLangChange)
      observer.disconnect()
    }
  }, [])

  return null
}

const OPTIONS: { value: Lang; label: string; aria: string }[] = [
  { value: "pt", label: "PT", aria: "Português" },
  { value: "es", label: "ES", aria: "Español" },
  { value: "en", label: "EN", aria: "English" },
]

function subscribeLang(onChange: () => void) {
  window.addEventListener(LANG_EVENT, onChange)
  window.addEventListener("storage", onChange)
  return () => {
    window.removeEventListener(LANG_EVENT, onChange)
    window.removeEventListener("storage", onChange)
  }
}

export function LanguageSelector({ className = "" }: { className?: string }) {
  const lang = useSyncExternalStore(subscribeLang, detectLang, () => "pt" as Lang)

  return (
    <div
      data-no-translate
      role="group"
      aria-label="Idioma / Idioma / Language"
      className={`flex shrink-0 items-center rounded-full border border-primex-line bg-primex-white p-0.5 min-[360px]:p-1 ${className}`}
    >
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-label={option.aria}
          aria-pressed={lang === option.value}
          onClick={() => setLang(option.value)}
          className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-1 md:px-2 text-[13px] font-bold transition-colors ${
            lang === option.value
              ? "bg-primex-green text-primex-black"
              : "text-primex-gray-700 hover:text-primex-ink"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
