/**
 * Tradução PT/ES/EN custo zero, sem biblioteca e sem mudar rotas.
 * O português é a fonte única no JSX/dados; o dicionário traduz o texto
 * renderizado no navegador. Preços em R$, marca, CNPJ e links não mudam.
 *
 * O dicionário (96 KB) NÃO entra no bundle inicial: ele só é baixado via
 * import() dinâmico quando o idioma ativo é ES ou EN (loadDictionary).
 * Visitante em português nunca paga esse peso. translateText é síncrono
 * e, enquanto o dicionário não carregou, devolve só os padrões sem
 * dicionário (datas e "/mês") ou null — quem chama em ES/EN deve aguardar
 * loadDictionary() antes (o componente <I18n/> faz isso no layout).
 */
type Dictionary = Record<string, [string, string]>

let dictionary: Dictionary | null = null
let dictionaryPromise: Promise<void> | null = null

export function isDictionaryLoaded(): boolean {
  return dictionary !== null
}

/**
 * Baixa o dicionário sob demanda. Idempotente: chamadas simultâneas
 * compartilham a mesma promessa e, depois de carregado, resolve na hora.
 * Se o download falhar, a promessa é limpa para a próxima chamada tentar
 * de novo (o erro é propagado para quem chamou decidir).
 */
export function loadDictionary(): Promise<void> {
  if (dictionary !== null) return Promise.resolve()
  if (dictionaryPromise === null) {
    dictionaryPromise = import("@/lib/i18n-dictionary")
      .then((mod) => {
        dictionary = mod.dictionary
      })
      .catch((error: unknown) => {
        dictionaryPromise = null
        throw error
      })
  }
  return dictionaryPromise
}
export type Lang = "pt" | "es" | "en"

export const LANG_STORAGE_KEY = "primex-lang"
export const LANG_EVENT = "primex-lang-change"

export function isLang(value: string | null | undefined): value is Lang {
  return value === "pt" || value === "es" || value === "en"
}

export function detectLang(): Lang {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("lang")
    if (isLang(fromUrl)) return fromUrl
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY)
    if (isLang(stored)) return stored
  } catch {
    // localStorage pode estar bloqueado; segue para o idioma do navegador.
  }
  const nav = (navigator.language || "pt").toLowerCase()
  if (nav.startsWith("es")) return "es"
  if (nav.startsWith("en")) return "en"
  return "pt"
}

export function setLang(lang: Lang) {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang)
  } catch {
    // Sem persistência, a troca vale para esta visita.
  }
  try {
    const url = new URL(window.location.href)
    url.searchParams.set("lang", lang)
    window.history.replaceState(null, "", url)
  } catch {
    // URL não editável não impede a troca de idioma.
  }
  window.dispatchEvent(new CustomEvent<Lang>(LANG_EVENT, { detail: lang }))
}

const normalize = (text: string) => text.replace(/\s+/g, " ").trim()

const MONTHS: Record<string, [string, string]> = {
  janeiro: ["enero", "January"],
  fevereiro: ["febrero", "February"],
  março: ["marzo", "March"],
  abril: ["abril", "April"],
  maio: ["mayo", "May"],
  junho: ["junio", "June"],
  julho: ["julio", "July"],
  agosto: ["agosto", "August"],
  setembro: ["septiembre", "September"],
  outubro: ["octubre", "October"],
  novembro: ["noviembre", "November"],
  dezembro: ["diciembre", "December"],
}

function translatePattern(text: string, lang: Exclude<Lang, "pt">): string | null {
  const i = lang === "es" ? 0 : 1
  // Data do blog: "14 de novembro de 2026"
  const date = text.match(/^(\d{1,2}) de ([a-zç]+) de (\d{4})$/i)
  if (date && MONTHS[date[2].toLowerCase()]) {
    const month = MONTHS[date[2].toLowerCase()][i]
    return lang === "es" ? `${date[1]} de ${month} de ${date[3]}` : `${month} ${date[1]}, ${date[3]}`
  }
  // Unidades de preço e fragmentos recorrentes, mantendo os valores em R$.
  const out = text
    .replace(/\/mês/g, lang === "es" ? "/mes" : "/month")
    .replace(/\/ano/g, lang === "es" ? "/año" : "/year")
    .replace(/min de leitura/g, lang === "es" ? "min de lectura" : "min read")
  if (out !== text) return out
  return null
}

function translateDictionary(text: string, lang: Exclude<Lang, "pt">): string | null {
  if (dictionary === null) return null
  const entry = dictionary[text]
  if (entry) return lang === "es" ? entry[0] : entry[1]
  return null
}

function translateExact(text: string, lang: Exclude<Lang, "pt">): string | null {
  return translateDictionary(text, lang) ?? translatePattern(text, lang)
}

/**
 * Traduz um texto renderizado. Além da correspondência exata, quebra
 * compostos reais do site ("Audiência. Descrição" e preços com "·")
 * e traduz cada parte conhecida, sem tocar no que não conhece.
 */
export function translateText(raw: string, lang: Lang): string | null {
  if (lang === "pt") return null
  const text = normalize(raw)
  if (!text) return null
  // Só o dicionário aqui: o padrão "/mês" -> "/month" é último recurso,
  // senão ele traduz a unidade e abandona o resto do composto em português
  // (detalhe de preço dos cards Agenda/Cadeira/CRM).
  const exact = translateDictionary(text, lang)
  if (exact !== null) return exact

  // Preços e listas com "·": traduz cada segmento conhecido.
  if (text.includes(" · ")) {
    let changed = false
    const translated = text.split(" · ").map((part) => {
      const hit = translateExact(part, lang)
      if (hit === null) return part
      changed = true
      return hit
    })
    if (changed) return translated.join(" · ")
  }

  // Compostos de frases ("Audiência. Descrição com duas frases."):
  // junta frases consecutivas até casar uma entrada do dicionário.
  const sentences = text.split(/(?<=\.)\s+/)
  if (sentences.length > 1) {
    const out: string[] = []
    let changed = false
    let i = 0
    while (i < sentences.length) {
      let matched: string | null = null
      let consumed = 0
      for (let j = sentences.length; j > i; j--) {
        const joined = sentences.slice(i, j).join(" ")
        const hit =
          translateExact(joined, lang) ??
          (joined.endsWith(".") ? translateExact(joined.slice(0, -1), lang) : null)
        if (hit !== null) {
          matched = joined.endsWith(".") && !hit.endsWith(".") ? `${hit}.` : hit
          consumed = j - i
          break
        }
      }
      if (matched === null) {
        out.push(sentences[i])
        i += 1
      } else {
        out.push(matched)
        changed = true
        i += consumed
      }
    }
    if (changed) return out.join(" ")
  }
  return translatePattern(text, lang)
}
