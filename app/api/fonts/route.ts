import { NextRequest, NextResponse } from 'next/server'
import { FONT_CATALOG } from '@/lib/fonts'

// Non-browser User-Agent forces Google Fonts CSS2 API to return direct .ttf URLs
// (supported by @react-pdf/renderer / fontkit).
const TTF_USER_AGENT = 'curl/8.0.0'

const fontMap = new Map(FONT_CATALOG.map((f) => [f.name.toLowerCase(), f]))

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const rawFamily = searchParams.get('family')?.trim()
  const rawWeight = searchParams.get('weight')?.trim() || '400'
  const rawStyle = searchParams.get('style')?.trim() || 'normal'

  if (!rawFamily) {
    return NextResponse.json({ error: 'Missing family parameter' }, { status: 400 })
  }

  const def = fontMap.get(rawFamily.toLowerCase())
  if (!def || def.system) {
    return NextResponse.json({ error: 'Unsupported font family' }, { status: 404 })
  }

  const weight = Number(rawWeight)
  if (!Number.isInteger(weight) || weight < 100 || weight > 900) {
    return NextResponse.json({ error: 'Invalid weight parameter' }, { status: 400 })
  }

  const style = rawStyle === 'italic' ? 'italic' : 'normal'
  const encoded = encodeURIComponent(def.name).replace(/%20/g, '+')
  const cssUrl =
    style === 'italic'
      ? `https://fonts.googleapis.com/css2?family=${encoded}:ital,wght@1,${weight}`
      : `https://fonts.googleapis.com/css2?family=${encoded}:wght@${weight}`

  try {
    const cssRes = await fetch(cssUrl, {
      headers: { 'User-Agent': TTF_USER_AGENT },
      next: { revalidate: 86400 },
    })

    if (!cssRes.ok) {
      return NextResponse.json(
        { error: `Google Fonts returned ${cssRes.status}` },
        { status: 404 }
      )
    }

    const css = await cssRes.text()
    const match = css.match(/url\((['"]?)(https:\/\/fonts\.gstatic\.com\/[^)'"]+\.ttf)\1\)/i)
    const ttfUrl = match?.[2]

    if (!ttfUrl) {
      return NextResponse.json({ error: 'TTF URL not found in font CSS' }, { status: 404 })
    }

    const fontRes = await fetch(ttfUrl, {
      next: { revalidate: 86400 },
    })

    if (!fontRes.ok) {
      return NextResponse.json(
        { error: `Failed to fetch font file (${fontRes.status})` },
        { status: 502 }
      )
    }

    const fontBuffer = await fontRes.arrayBuffer()

    return new NextResponse(fontBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'font/ttf',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    })
  } catch (error) {
    console.error('Error proxying Google Font:', error)
    return NextResponse.json({ error: 'Failed to load font' }, { status: 500 })
  }
}
