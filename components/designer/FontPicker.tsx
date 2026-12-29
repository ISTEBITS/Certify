'use client'

import React, { useState, useRef, useEffect, useMemo } from 'react'
import { createPortal } from 'react-dom'
import { ChevronDown, Search, Check, X } from 'lucide-react'
import {
  FONT_CATALOG,
  FONT_CATEGORIES,
  FontCategory,
  loadGoogleFont,
  loadFontPreviews,
} from '@/lib/fonts'

interface FontPickerProps {
  value: string
  onChange: (fontFamily: string) => void
  className?: string
}

export function FontPicker({ value, onChange, className = '' }: FontPickerProps) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<FontCategory | 'all'>('all')
  const [coords, setCoords] = useState<{ top: number; left: number; width: number }>({
    top: 0,
    left: 0,
    width: 280,
  })
  const triggerRef = useRef<HTMLButtonElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)

  const currentFont = value || 'Arial'

  const filteredFonts = useMemo(() => {
    const q = search.trim().toLowerCase()
    return FONT_CATALOG.filter((font) => {
      if (category !== 'all' && font.category !== category) return false
      if (q && !font.name.toLowerCase().includes(q)) return false
      return true
    })
  }, [search, category])

  // Position dropdown relative to trigger button in a body portal
  const updatePosition = () => {
    if (!triggerRef.current) return
    const rect = triggerRef.current.getBoundingClientRect()
    const dropdownWidth = 280
    const left = Math.min(
      Math.max(8, rect.left),
      window.innerWidth - dropdownWidth - 8
    )
    setCoords({
      top: rect.bottom + 4,
      left,
      width: dropdownWidth,
    })
  }

  useEffect(() => {
    if (!open) return
    updatePosition()

    // Focus search input cleanly
    const timer = setTimeout(() => {
      searchRef.current?.focus()
    }, 10)

    const onClickOutside = (e: MouseEvent) => {
      const target = e.target as Node
      if (
        triggerRef.current?.contains(target) ||
        dropdownRef.current?.contains(target)
      ) {
        return
      }
      setOpen(false)
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
      }
    }

    const onResizeOrScroll = () => updatePosition()

    document.addEventListener('mousedown', onClickOutside)
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResizeOrScroll)
    window.addEventListener('scroll', onResizeOrScroll, true)

    return () => {
      clearTimeout(timer)
      document.removeEventListener('mousedown', onClickOutside)
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResizeOrScroll)
      window.removeEventListener('scroll', onResizeOrScroll, true)
    }
  }, [open])

  // Load preview fonts for currently visible category/search results
  useEffect(() => {
    if (!open) return
    const toPreview = filteredFonts.map((f) => f.name)
    loadFontPreviews(toPreview)
  }, [open, filteredFonts])

  const handleSelect = (fontName: string) => {
    onChange(fontName)
    void loadGoogleFont(fontName)
    setOpen(false)
    setSearch('')
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`h-7 px-2 flex items-center justify-between gap-1.5 rounded-md border border-input bg-background hover:bg-muted/60 text-xs text-foreground transition-colors w-full ${className}`}
        title={`Font: ${currentFont}`}
      >
        <span
          className="truncate text-left"
          style={{ fontFamily: currentFont }}
        >
          {currentFont}
        </span>
        <ChevronDown className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={dropdownRef}
            style={{
              position: 'fixed',
              top: coords.top,
              left: coords.left,
              width: coords.width,
              zIndex: 9999,
            }}
            className="bg-popover text-popover-foreground border border-border rounded-lg shadow-xl overflow-hidden flex flex-col max-h-[380px] select-none animate-in fade-in-0 zoom-in-95 duration-100"
          >
            {/* Search Box */}
            <div className="p-2 border-b border-border bg-card">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <input
                  ref={searchRef}
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={`Search ${FONT_CATALOG.length} fonts...`}
                  className="w-full h-8 pl-8 pr-7 text-xs rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring select-text"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-1 mt-2">
                {FONT_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-medium transition-colors ${
                      category === cat.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Scrollable Font List */}
            <div className="overflow-y-auto p-1.5 space-y-0.5 max-h-[260px] show-scrollbar">
              {filteredFonts.length === 0 ? (
                <p className="text-xs text-muted-foreground text-center py-6">
                  No fonts match &ldquo;{search}&rdquo;
                </p>
              ) : (
                filteredFonts.map((font) => {
                  const isSelected =
                    currentFont.toLowerCase() === font.name.toLowerCase()
                  return (
                    <button
                      key={font.name}
                      type="button"
                      onClick={() => handleSelect(font.name)}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-left transition-colors ${
                        isSelected
                          ? 'bg-primary/10 text-primary font-semibold'
                          : 'hover:bg-muted text-foreground'
                      }`}
                    >
                      <span
                        className="text-sm leading-snug truncate"
                        style={{ fontFamily: `"${font.name}", ${font.category === 'system' ? 'sans-serif' : font.category}` }}
                      >
                        {font.name}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0 ml-2">
                        {isSelected ? (
                          <Check className="h-3.5 w-3.5 text-primary" />
                        ) : (
                          <span className="text-[10px] text-muted-foreground capitalize">
                            {font.category === 'sans-serif'
                              ? 'Sans'
                              : font.category === 'monospace'
                              ? 'Mono'
                              : font.category}
                          </span>
                        )}
                      </div>
                    </button>
                  )
                })
              )}
            </div>
          </div>,
          document.body
        )}
    </>
  )
}
