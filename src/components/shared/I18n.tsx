"use client"

import { useEffect, useSyncExternalStore } from "react"
import {
  detectLang,
  isDictionaryLoaded,
  isLang,
  loadDictionary,
  setLang,
  translateText,
  LANG_EVENT,
  type Lang,
} from "@/lib/i18n"

const ATTRS = ["placeholder", "aria-label", "title", "alt"] as const
const HTML_LANG: Record<Lang, string> = { pt: "pt-BR", es: "es", en: "en" }

type Tracked = { original: string; applied: string }

/**
 * Aplica a tradução sobre o DOM renderizado e observa mudanças
 * (troca de rota, filtro, menu, validação do formulário, portal do select).
 *
 * Para cada texto/atributo/href guardamos o valor original (fonte, em
 * português ou já localizado pelo próprio componente) e o último valor
 * que NÓS aplicamos. Se o valor atual difere do aplicado, quem mudou foi
 * o React (ex.: simulador trocou operação/dor e gerou um href novo do
 * WhatsApp): o valor atual vira a nova fonte e é traduzido a partir dele.
 * É isso que impede reaplicar a mensagem da primeira seleção ao trocar
 * de idioma — href dinâmico nunca é cacheado como fonte fixa.
 *
 * O dicionário só é baixado (import dinâmico) quando o idioma é ES/EN;
 * em português nada é baixado. O observer só processa os nós
 * adicionados/alterados de cada mutação, sem revarrer o body inteiro —
 * varredura completa só na montagem e na troca de idioma.
 */
export function I18n() {
  useEffect(() => {
    let lang: Lang = detectLang()
    let disposed = false
    // Invalida aplicações assíncronas obsoletas (troca rápida PT→ES→PT
    // enquanto o dicionário ainda baixa não pode reaplicar ES depois).
    let generation = 0
    const textState = new WeakMap<Text, Tracked>()
    const attrState = new WeakMap<Element, Map<string, Tracked>>()
    const hrefState = new WeakMap<Element, Tracked>()

    const ready = () => lang === "pt" || isDictionaryLoaded()

    const skip = (node: Node) => {
      const el = node instanceof Element ? node : node.parentElement
      return !!el?.closest("script, style, [data-no-translate]")
    }

    const applyText = (node: Text) => {
      if (skip(node)) return
      const current = node.nodeValue ?? ""
      let state = textState.get(node)
      if (!state || current !== state.applied) {
        state = { original: current, applied: current }
        textState.set(node, state)
      }
      const translated = translateText(state.original, lang)
      // Preserva espaços das bordas do nó original (fragmentos de JSX).
      const lead = state.original.match(/^\s*/)?.[0] ?? ""
      const trail = state.original.match(/\s*$/)?.[0] ?? ""
      const value = translated ? `${lead}${translated}${trail}` : state.original
      if (current !== value) node.nodeValue = value
      state.applied = value
    }

    const applyAttr = (el: Element, attr: string) => {
      const current = el.getAttribute(attr)
      if (current === null) return
      let map = attrState.get(el)
      if (!map) {
        map = new Map()
        attrState.set(el, map)
      }
      let state = map.get(attr)
      if (!state || current !== state.applied) {
        state = { original: current, applied: current }
        map.set(attr, state)
      }
      const value = translateText(state.original, lang) ?? state.original
      if (current !== value) el.setAttribute(attr, value)
      state.applied = value
    }

    const applyHref = (el: HTMLAnchorElement) => {
      const current = el.href
      if (!current.includes("wa.me/")) {
        hrefState.delete(el)
        return
      }
      let state = hrefState.get(el)
      if (!state || current !== state.applied) {
        // Href novo gerado pelo React (seleção do simulador, idioma do
        // próprio componente): ele é a fonte atual, nunca o cache antigo.
        state = { original: current, applied: current }
        hrefState.set(el, state)
      }
      let value = state.original
      try {
        const url = new URL(state.original)
        const message = url.searchParams.get("text")
        const translated = message ? translateText(message, lang) : null
        if (translated) {
          url.searchParams.set("text", translated)
          value = url.toString()
        }
      } catch {
        // Link malformado fica como está.
      }
      if (current !== value) el.href = value
      state.applied = value
    }

    const applyElement = (el: Element) => {
      if (skip(el)) return
      for (const attr of ATTRS) applyAttr(el, attr)
      // Mensagem pré-preenchida do WhatsApp acompanha o idioma.
      if (el instanceof HTMLAnchorElement) applyHref(el)
    }

    let appliedTitle: string | null = null
    const applyDocument = () => {
      document.documentElement.lang = HTML_LANG[lang]
      document.documentElement.dataset.lang = lang
      // O título original em português sobrevive à troca de rota no dataset.
      // Título atual que não é o original, nem o que nós aplicamos, nem a
      // tradução do original é título novo de outra rota: vira o original.
      const current = document.title
      let originalTitle = document.documentElement.dataset.titlePt
      if (
        !originalTitle ||
        (current !== originalTitle &&
          current !== appliedTitle &&
          current !== translateText(originalTitle, "es") &&
          current !== translateText(originalTitle, "en"))
      ) {
        originalTitle = current
        document.documentElement.dataset.titlePt = current
      }
      const nextTitle = translateText(originalTitle, lang) ?? originalTitle
      if (current !== nextTitle) document.title = nextTitle
      appliedTitle = nextTitle
    }

    // Só a subárvore recebida — nunca o body inteiro a partir do observer.
    const applyTree = (root: Node) => {
      if (root instanceof Text) applyText(root)
      if (root instanceof Element) applyElement(root)
      const walker = document.createTreeWalker(
        root,
        NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT,
      )
      let node: Node | null
      while ((node = walker.nextNode())) {
        if (node instanceof Text) applyText(node)
        else if (node instanceof Element) applyElement(node)
      }
    }

    const applyAll = () => {
      applyTree(document.body)
      applyDocument()
      // Descarta as mutações que a nossa própria aplicação gerou; o que
      // o React mudar depois chega em registros novos normalmente.
      observer.takeRecords()
    }

    // Em ES/EN, só aplica depois que o dicionário baixar; até lá o DOM
    // fica como o React renderizou (PT ou já localizado pelo componente)
    // e a aplicação completa ao final cobre tudo que mudou no caminho.
    const applyWhenReady = () => {
      const gen = ++generation
      if (ready()) {
        applyAll()
        return
      }
      loadDictionary()
        .then(() => {
          if (!disposed && gen === generation) applyAll()
        })
        .catch(() => {
          // Sem dicionário (rede/chunk falhou), mantém o português e
          // tenta de novo na próxima troca/clique no seletor de idioma.
        })
    }

    // Título muda na navegação sem passar pelo body: reaplica só o
    // documento (lang + título), sem varrer a página.
    const checkTitle = () => applyDocument()

    const observer = new MutationObserver((mutations) => {
      if (!ready()) return
      const roots: Node[] = []
      const elements = new Set<Element>()
      for (const mutation of mutations) {
        if (mutation.type === "characterData" && mutation.target instanceof Text) {
          roots.push(mutation.target)
        } else if (mutation.type === "attributes" && mutation.target instanceof Element) {
          elements.add(mutation.target)
        }
        mutation.addedNodes.forEach((node) => {
          if (document.head.contains(node)) return
          roots.push(node)
        })
      }
      // Sem duplicar trabalho: nó contido em outro já coletado é coberto
      // pela varredura da subárvore do ancestral.
      const uniqueRoots = [...new Set(roots)]
      const topRoots = uniqueRoots.filter(
        (node) => !uniqueRoots.some((other) => other !== node && other.contains(node)),
      )
      for (const root of topRoots) applyTree(root)
      for (const el of elements) {
        if (!topRoots.some((root) => root === el || root.contains(el))) {
          applyElement(el)
        }
      }
      // Título muda na navegação sem passar pelo body.
      checkTitle()
      observer.takeRecords()
    })

    const onLangChange = (event: Event) => {
      const next = (event as CustomEvent<Lang>).detail
      if (!isLang(next)) return
      lang = next
      // Mesmo idioma de novo também reaplica: é o caminho de nova
      // tentativa se o download do dicionário tiver falhado antes.
      applyWhenReady()
    }

    window.addEventListener(LANG_EVENT, onLangChange)
    applyWhenReady()
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      // href observado: href dinâmico do WhatsApp (simulador) é
      // reprocessado a partir do valor atual, nunca de cache antigo.
      attributeFilter: [...ATTRS, "href"],
    })
    observer.observe(document.head, { childList: true, subtree: true, characterData: true })

    return () => {
      disposed = true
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
