export type FontCategory =
  | 'system'
  | 'sans-serif'
  | 'serif'
  | 'display'
  | 'script'
  | 'monospace'

export interface FontDefinition {
  name: string
  category: FontCategory
  /** True if built into OS/browser and does not need Google Fonts */
  system?: boolean
  /** CSS query weights for Google Fonts v2 API */
  weights?: string
  /** Whether italic variants exist on Google Fonts */
  italic?: boolean
}

export const FONT_CATEGORIES: Array<{ id: FontCategory | 'all'; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'sans-serif', label: 'Sans' },
  { id: 'serif', label: 'Serif' },
  { id: 'display', label: 'Display' },
  { id: 'script', label: 'Script' },
  { id: 'monospace', label: 'Mono' },
  { id: 'system', label: 'System' },
]

export const FONT_CATALOG: FontDefinition[] = [
  // System / Web-Safe
  { name: 'Arial', category: 'system', system: true },
  { name: 'Helvetica', category: 'system', system: true },
  { name: 'Georgia', category: 'system', system: true },
  { name: 'Times New Roman', category: 'system', system: true },
  { name: 'Courier New', category: 'system', system: true },
  { name: 'Verdana', category: 'system', system: true },
  { name: 'Trebuchet MS', category: 'system', system: true },
  { name: 'Impact', category: 'system', system: true },
  { name: 'Palatino', category: 'system', system: true },

  // Sans-Serif
  { name: 'Inter', category: 'sans-serif', weights: '400;500;600;700', italic: true },
  { name: 'Roboto', category: 'sans-serif', weights: '400;500;700', italic: true },
  { name: 'Open Sans', category: 'sans-serif', weights: '400;600;700', italic: true },
  { name: 'Lato', category: 'sans-serif', weights: '400;700', italic: true },
  { name: 'Montserrat', category: 'sans-serif', weights: '400;500;600;700', italic: true },
  { name: 'Poppins', category: 'sans-serif', weights: '400;500;600;700', italic: true },
  { name: 'Raleway', category: 'sans-serif', weights: '400;500;600;700', italic: true },
  { name: 'Nunito', category: 'sans-serif', weights: '400;600;700', italic: true },
  { name: 'Work Sans', category: 'sans-serif', weights: '400;500;600;700', italic: true },
  { name: 'DM Sans', category: 'sans-serif', weights: '400;500;700', italic: true },
  { name: 'Plus Jakarta Sans', category: 'sans-serif', weights: '400;500;600;700', italic: true },
  { name: 'Source Sans 3', category: 'sans-serif', weights: '400;600;700', italic: true },
  { name: 'Ubuntu', category: 'sans-serif', weights: '400;500;700', italic: true },
  { name: 'Quicksand', category: 'sans-serif', weights: '400;500;600;700' },
  { name: 'Mulish', category: 'sans-serif', weights: '400;600;700', italic: true },
  { name: 'Outfit', category: 'sans-serif', weights: '400;500;600;700' },
  { name: 'Manrope', category: 'sans-serif', weights: '400;500;600;700' },
  { name: 'Rubik', category: 'sans-serif', weights: '400;500;700', italic: true },
  { name: 'Karla', category: 'sans-serif', weights: '400;500;700', italic: true },
  { name: 'Barlow', category: 'sans-serif', weights: '400;500;600;700', italic: true },
  { name: 'Josefin Sans', category: 'sans-serif', weights: '400;600;700', italic: true },
  { name: 'Exo 2', category: 'sans-serif', weights: '400;600;700', italic: true },
  { name: 'Cabin', category: 'sans-serif', weights: '400;600;700', italic: true },
  { name: 'Fira Sans', category: 'sans-serif', weights: '400;500;700', italic: true },
  { name: 'Noto Sans', category: 'sans-serif', weights: '400;600;700', italic: true },
  { name: 'Space Grotesk', category: 'sans-serif', weights: '400;500;600;700' },
  { name: 'Sora', category: 'sans-serif', weights: '400;600;700' },
  { name: 'Syne', category: 'sans-serif', weights: '400;600;700' },

  // Serif
  { name: 'Playfair Display', category: 'serif', weights: '400;600;700', italic: true },
  { name: 'Merriweather', category: 'serif', weights: '400;700', italic: true },
  { name: 'Lora', category: 'serif', weights: '400;600;700', italic: true },
  { name: 'EB Garamond', category: 'serif', weights: '400;600;700', italic: true },
  { name: 'Libre Baskerville', category: 'serif', weights: '400;700', italic: true },
  { name: 'Crimson Text', category: 'serif', weights: '400;600;700', italic: true },
  { name: 'Cormorant Garamond', category: 'serif', weights: '400;600;700', italic: true },
  { name: 'PT Serif', category: 'serif', weights: '400;700', italic: true },
  { name: 'Bitter', category: 'serif', weights: '400;600;700', italic: true },
  { name: 'Noto Serif', category: 'serif', weights: '400;700', italic: true },
  { name: 'Spectral', category: 'serif', weights: '400;600;700', italic: true },
  { name: 'Bodoni Moda', category: 'serif', weights: '400;600;700', italic: true },
  { name: 'Libre Caslon Text', category: 'serif', weights: '400;700', italic: true },
  { name: 'Cardo', category: 'serif', weights: '400;700', italic: true },
  { name: 'Alegreya', category: 'serif', weights: '400;600;700', italic: true },
  { name: 'Vollkorn', category: 'serif', weights: '400;600;700', italic: true },
  { name: 'Unna', category: 'serif', weights: '400;700', italic: true },

  // Display / Formal / Certificate Headings
  { name: 'Cinzel', category: 'display', weights: '400;600;700' },
  { name: 'Cinzel Decorative', category: 'display', weights: '400;700' },
  { name: 'Oswald', category: 'display', weights: '400;500;600;700' },
  { name: 'Bebas Neue', category: 'display', weights: '400' },
  { name: 'Abril Fatface', category: 'display', weights: '400' },
  { name: 'Anton', category: 'display', weights: '400' },
  { name: 'Archivo Black', category: 'display', weights: '400' },
  { name: 'Righteous', category: 'display', weights: '400' },
  { name: 'Lobster', category: 'display', weights: '400' },
  { name: 'Alfa Slab One', category: 'display', weights: '400' },
  { name: 'Marcellus', category: 'display', weights: '400' },
  { name: 'Forum', category: 'display', weights: '400' },
  { name: 'Poiret One', category: 'display', weights: '400' },
  { name: 'Yeseva One', category: 'display', weights: '400' },
  { name: 'Rozha One', category: 'display', weights: '400' },
  { name: 'Prata', category: 'display', weights: '400' },
  { name: 'Cormorant SC', category: 'display', weights: '400;600;700' },

  // Script / Calligraphy / Signatures
  { name: 'Great Vibes', category: 'script', weights: '400' },
  { name: 'Dancing Script', category: 'script', weights: '400;600;700' },
  { name: 'Alex Brush', category: 'script', weights: '400' },
  { name: 'Pacifico', category: 'script', weights: '400' },
  { name: 'Allura', category: 'script', weights: '400' },
  { name: 'Sacramento', category: 'script', weights: '400' },
  { name: 'Parisienne', category: 'script', weights: '400' },
  { name: 'Satisfy', category: 'script', weights: '400' },
  { name: 'Caveat', category: 'script', weights: '400;600;700' },
  { name: 'Kaushan Script', category: 'script', weights: '400' },
  { name: 'Tangerine', category: 'script', weights: '400;700' },
  { name: 'Pinyon Script', category: 'script', weights: '400' },
  { name: 'Italianno', category: 'script', weights: '400' },
  { name: 'Herr Von Muellerhoff', category: 'script', weights: '400' },
  { name: 'Yellowtail', category: 'script', weights: '400' },
  { name: 'Courgette', category: 'script', weights: '400' },
  { name: 'Marck Script', category: 'script', weights: '400' },
  { name: 'Bad Script', category: 'script', weights: '400' },
  { name: 'Qwigley', category: 'script', weights: '400' },
  { name: 'Cormorant Upright', category: 'script', weights: '400;600;700' },

  // Monospace
  { name: 'Fira Code', category: 'monospace', weights: '400;600;700' },
  { name: 'JetBrains Mono', category: 'monospace', weights: '400;600;700', italic: true },
  { name: 'Source Code Pro', category: 'monospace', weights: '400;600;700', italic: true },
  { name: 'Roboto Mono', category: 'monospace', weights: '400;600;700', italic: true },
  { name: 'IBM Plex Mono', category: 'monospace', weights: '400;600;700', italic: true },
  { name: 'Space Mono', category: 'monospace', weights: '400;700', italic: true },
  { name: 'Inconsolata', category: 'monospace', weights: '400;600;700' },
]

export const FONT_FAMILIES: string[] = FONT_CATALOG.map((f) => f.name)

const fontMap = new Map<string, FontDefinition>(
  FONT_CATALOG.map((f) => [f.name.toLowerCase(), f])
)

const loadedFonts = new Set<string>()
const pendingLoads = new Map<string, Promise<void>>()

function buildGoogleFontFamilyParam(name: string, def?: FontDefinition): string {
  const encoded = name.trim().replace(/\s+/g, '+')
  if (!def) {
    return `${encoded}:wght@400;700`
  }
  const weights = def.weights || '400;700'
  if (def.italic) {
    const wList = weights.split(';').filter(Boolean)
    const tuples = [
      ...wList.map((w) => `0,${w}`),
      ...wList.map((w) => `1,${w}`),
    ]
    return `${encoded}:ital,wght@${tuples.join(';')}`
  }
  return `${encoded}:wght@${weights}`
}

function injectStylesheet(href: string, id: string): Promise<void> {
  return new Promise((resolve) => {
    if (typeof document === 'undefined') {
      resolve()
      return
    }
    const existing = document.getElementById(id)
    if (existing) {
      resolve()
      return
    }
    const link = document.createElement('link')
    link.id = id
    link.rel = 'stylesheet'
    link.href = href
    link.onload = () => resolve()
    link.onerror = () => resolve()
    document.head.appendChild(link)
  })
}

export function isSystemFont(fontFamily?: string): boolean {
  if (!fontFamily) return true
  const def = fontMap.get(fontFamily.trim().toLowerCase())
  return Boolean(def?.system)
}

/**
 * Dynamically loads a single Google Font and waits for browser font readiness
 * so HTML/Canvas (Konva) renders with the true font glyphs immediately.
 */
export function loadGoogleFont(fontFamily?: string): Promise<void> {
  if (typeof window === 'undefined' || !fontFamily) return Promise.resolve()

  const clean = fontFamily.split(',')[0].replace(/['"]/g, '').trim()
  if (!clean) return Promise.resolve()

  const key = clean.toLowerCase()
  const def = fontMap.get(key)
  if (def?.system) return Promise.resolve()
  if (loadedFonts.has(key)) return Promise.resolve()

  const inFlight = pendingLoads.get(key)
  if (inFlight) return inFlight

  const familyParam = buildGoogleFontFamilyParam(def?.name || clean, def)
  const href = `https://fonts.googleapis.com/css2?family=${familyParam}&display=swap`
  const linkId = `gfont-${key.replace(/[^a-z0-9]/g, '-')}`

  const promise = (async () => {
    await injectStylesheet(href, linkId)
    if (document.fonts?.load) {
      const fName = `"${def?.name || clean}"`
      await Promise.allSettled([
        document.fonts.load(`400 20px ${fName}`),
        document.fonts.load(`700 20px ${fName}`),
      ])
    }
    loadedFonts.add(key)
    pendingLoads.delete(key)
  })()

  pendingLoads.set(key, promise)
  return promise
}

/**
 * Loads multiple Google Fonts in a single batched stylesheet request.
 * Useful when opening a template or verifying a certificate with several fonts.
 */
export function loadGoogleFontsBatch(fontFamilies: Array<string | undefined>): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve()

  const uniqueToLoad: Array<{ key: string; name: string; def?: FontDefinition }> = []
  const seen = new Set<string>()

  for (const raw of fontFamilies) {
    if (!raw) continue
    const clean = raw.split(',')[0].replace(/['"]/g, '').trim()
    if (!clean) continue
    const key = clean.toLowerCase()
    if (seen.has(key) || loadedFonts.has(key)) continue
    const def = fontMap.get(key)
    if (def?.system) continue
    seen.add(key)
    uniqueToLoad.push({ key, name: def?.name || clean, def })
  }

  if (uniqueToLoad.length === 0) return Promise.resolve()

  const params = uniqueToLoad
    .map((item) => `family=${buildGoogleFontFamilyParam(item.name, item.def)}`)
    .join('&')
  const href = `https://fonts.googleapis.com/css2?${params}&display=swap`
  const hash = uniqueToLoad
    .map((i) => i.key)
    .sort()
    .join('-')
    .replace(/[^a-z0-9-]/g, '')
    .slice(0, 60)
  const linkId = `gfont-batch-${hash}`

  return (async () => {
    await injectStylesheet(href, linkId)
    if (document.fonts?.load) {
      await Promise.allSettled(
        uniqueToLoad.map((item) => document.fonts.load(`400 20px "${item.name}"`))
      )
    }
    for (const item of uniqueToLoad) {
      loadedFonts.add(item.key)
    }
  })()
}

/**
 * Lightweight preview loader: loads only the regular weight (400) for a batch of
 * fonts in a picker dropdown so previews render in their real typeface quickly.
 */
export function loadFontPreviews(fontNames: string[]): void {
  if (typeof window === 'undefined') return
  const missing = fontNames.filter((name) => {
    const key = name.toLowerCase()
    const def = fontMap.get(key)
    return !def?.system && !loadedFonts.has(key)
  })
  if (missing.length === 0) return

  // Chunk into batches of 15 to keep URL lengths well within limits
  const chunkSize = 15
  for (let i = 0; i < missing.length; i += chunkSize) {
    const chunk = missing.slice(i, i + chunkSize)
    const params = chunk
      .map((name) => `family=${encodeURIComponent(name).replace(/%20/g, '+')}`)
      .join('&')
    const href = `https://fonts.googleapis.com/css2?${params}&display=swap`
    const id = `gfont-preview-${i}-${chunk[0].toLowerCase().replace(/[^a-z0-9]/g, '')}`
    void injectStylesheet(href, id)
  }
}
