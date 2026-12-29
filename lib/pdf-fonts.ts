import { Font } from '@react-pdf/renderer'
import { FONT_CATALOG, FontDefinition } from '@/lib/fonts'

const fontMap = new Map<string, FontDefinition>(
  FONT_CATALOG.map((f) => [f.name.toLowerCase(), f])
)

// Track registered families in @react-pdf/renderer to avoid duplicate registration
const registeredFamilies = new Map<
  string,
  {
    family: string
    hasBold: boolean
    hasItalic: boolean
    hasBoldItalic: boolean
  }
>()

const inFlightRegistrations = new Map<string, Promise<void>>()

// Non-browser User-Agent forces Google Fonts API to return direct .ttf URLs (supported by @react-pdf/renderer)
const TTF_USER_AGENT = 'curl/8.0.0'

function getCanonicalFontName(rawFamily?: string): string {
  if (!rawFamily) return 'Helvetica'
  return rawFamily.split(',')[0].replace(/['"]/g, '').trim()
}

function getFallbackPdfFont(fontFamily?: string): string {
  if (!fontFamily) return 'Helvetica'
  const lower = fontFamily.toLowerCase()
  if (
    lower.includes('courier') ||
    lower.includes('mono') ||
    lower.includes('fira code') ||
    lower.includes('jetbrains') ||
    lower.includes('source code') ||
    lower.includes('inconsolata')
  ) {
    return 'Courier'
  }
  if (
    lower.includes('times') ||
    lower.includes('georgia') ||
    lower.includes('palatino') ||
    lower.includes('garamond') ||
    lower.includes('serif') ||
    lower.includes('playfair') ||
    lower.includes('cinzel') ||
    lower.includes('lora') ||
    lower.includes('merriweather') ||
    lower.includes('baskerville') ||
    lower.includes('caslon') ||
    lower.includes('crimson') ||
    lower.includes('bodoni') ||
    lower.includes('cardo') ||
    lower.includes('alegreya') ||
    lower.includes('vollkorn') ||
    lower.includes('unna') ||
    lower.includes('prata') ||
    lower.includes('cormorant') ||
    lower.includes('marcellus') ||
    lower.includes('spectral') ||
    lower.includes('bitter')
  ) {
    return 'Times-Roman'
  }
  return 'Helvetica'
}

/**
 * Resolves a direct TTF URL on the server from Google Fonts CSS2 API.
 */
async function resolveServerTtfUrl(
  name: string,
  weight: number,
  style: 'normal' | 'italic'
): Promise<string | null> {
  const encoded = encodeURIComponent(name).replace(/%20/g, '+')
  const cssUrl =
    style === 'italic'
      ? `https://fonts.googleapis.com/css2?family=${encoded}:ital,wght@1,${weight}`
      : `https://fonts.googleapis.com/css2?family=${encoded}:wght@${weight}`

  try {
    const res = await fetch(cssUrl, {
      headers: { 'User-Agent': TTF_USER_AGENT },
    })
    if (!res.ok) return null
    const css = await res.text()
    const match = css.match(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+\.ttf)\)/i)
    return match?.[1] ?? null
  } catch {
    return null
  }
}

/**
 * Fetches TTF bytes via our same-origin `/api/fonts` proxy in the browser
 * (zero CORS issues) or resolves direct `fonts.gstatic.com` TTF URL on the server.
 */
async function resolveFontSrc(
  name: string,
  weight: 400 | 700,
  style: 'normal' | 'italic'
): Promise<string | null> {
  if (typeof window !== 'undefined') {
    const url = `${window.location.origin}/api/fonts?family=${encodeURIComponent(
      name
    )}&weight=${weight}&style=${style}`
    try {
      const res = await fetch(url)
      if (!res.ok) return null
      // Return direct URL so @react-pdf/renderer can load it from HTTP cache
      return url
    } catch {
      return null
    }
  }

  return resolveServerTtfUrl(name, weight, style)
}

async function registerSingleFont(rawFamily: string): Promise<void> {
  const clean = getCanonicalFontName(rawFamily)
  if (!clean) return
  const key = clean.toLowerCase()

  const def = fontMap.get(key)
  if (!def || def.system) return
  if (registeredFamilies.has(key)) return

  const existingPromise = inFlightRegistrations.get(key)
  if (existingPromise) return existingPromise

  const promise = (async () => {
    try {
      const weights = (def.weights || '400').split(';').map((w) => Number(w))
      const supportsBold = weights.some((w) => w >= 600)
      const supportsItalic = Boolean(def.italic)

      const regularSrc = await resolveFontSrc(def.name, 400, 'normal')
      if (!regularSrc) return

      const fonts: Array<{
        src: string
        fontWeight?: 400 | 700
        fontStyle?: 'normal' | 'italic'
      }> = [{ src: regularSrc, fontWeight: 400, fontStyle: 'normal' }]

      let hasBold = false
      let hasItalic = false
      let hasBoldItalic = false

      const tasks: Promise<void>[] = []

      if (supportsBold) {
        tasks.push(
          resolveFontSrc(def.name, 700, 'normal').then((src) => {
            if (src) {
              fonts.push({ src, fontWeight: 700, fontStyle: 'normal' })
              hasBold = true
            }
          })
        )
      }

      if (supportsItalic) {
        tasks.push(
          resolveFontSrc(def.name, 400, 'italic').then((src) => {
            if (src) {
              fonts.push({ src, fontWeight: 400, fontStyle: 'italic' })
              hasItalic = true
            }
          })
        )
      }

      if (supportsBold && supportsItalic) {
        tasks.push(
          resolveFontSrc(def.name, 700, 'italic').then((src) => {
            if (src) {
              fonts.push({ src, fontWeight: 700, fontStyle: 'italic' })
              hasBoldItalic = true
            }
          })
        )
      }

      await Promise.all(tasks)

      Font.register({
        family: def.name,
        fonts,
      })

      registeredFamilies.set(key, {
        family: def.name,
        hasBold,
        hasItalic,
        hasBoldItalic,
      })
    } catch (error) {
      console.warn(`Could not register PDF font "${def.name}":`, error)
    } finally {
      inFlightRegistrations.delete(key)
    }
  })()

  inFlightRegistrations.set(key, promise)
  return promise
}

/**
 * Call this before `pdf(<CertificatePDF cert={cert} />).toBlob()` or `.toBuffer()`
 * so every Google Font used in the certificate is embedded directly into the PDF.
 */
export async function registerPdfFontsForCertificate(cert: any): Promise<void> {
  const elements = cert?.templateConfig?.elements
  if (!Array.isArray(elements)) return

  const families = new Set<string>()
  for (const el of elements) {
    if (el?.type === 'text') {
      if (el.fontFamily) families.add(el.fontFamily)
      if (Array.isArray(el.richTextSegments)) {
        for (const seg of el.richTextSegments) {
          if (seg?.fontFamily) families.add(seg.fontFamily)
        }
      }
    }
  }

  if (families.size === 0) return

  await Promise.allSettled(
    Array.from(families).map((family) => registerSingleFont(family))
  )
}

/**
 * Returns the exact `{ fontFamily, fontWeight, fontStyle }` safe to pass to
 * `@react-pdf/renderer`'s `<Text>` without throwing missing-weight errors.
 */
export function resolvePdfFontStyle(
  rawFamily: string | undefined,
  isBold: boolean,
  isItalic: boolean
): {
  fontFamily: string
  fontWeight: 'normal' | 'bold'
  fontStyle: 'normal' | 'italic'
} {
  const clean = getCanonicalFontName(rawFamily)
  const key = clean.toLowerCase()
  const registered = registeredFamilies.get(key)

  if (registered) {
    if (isBold && isItalic) {
      if (registered.hasBoldItalic) {
        return { fontFamily: registered.family, fontWeight: 'bold', fontStyle: 'italic' }
      }
      if (registered.hasBold) {
        return { fontFamily: registered.family, fontWeight: 'bold', fontStyle: 'normal' }
      }
      if (registered.hasItalic) {
        return { fontFamily: registered.family, fontWeight: 'normal', fontStyle: 'italic' }
      }
      return { fontFamily: registered.family, fontWeight: 'normal', fontStyle: 'normal' }
    }

    if (isBold) {
      return {
        fontFamily: registered.family,
        fontWeight: registered.hasBold ? 'bold' : 'normal',
        fontStyle: 'normal',
      }
    }

    if (isItalic) {
      return {
        fontFamily: registered.family,
        fontWeight: 'normal',
        fontStyle: registered.hasItalic ? 'italic' : 'normal',
      }
    }

    return { fontFamily: registered.family, fontWeight: 'normal', fontStyle: 'normal' }
  }

  // Fallback to built-in PDF families for system fonts or failed font loads
  return {
    fontFamily: getFallbackPdfFont(rawFamily),
    fontWeight: isBold ? 'bold' : 'normal',
    fontStyle: isItalic ? 'italic' : 'normal',
  }
}
