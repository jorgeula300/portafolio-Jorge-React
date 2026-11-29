import { describe, it, expect } from 'vitest'
import { resolveInitialTheme, resolveInitialLang, hasStoredTheme } from './prefs'

describe('resolveInitialTheme', () => {
  it('usa la elección guardada', () => {
    expect(resolveInitialTheme('dark', false)).toBe('dark')
    expect(resolveInitialTheme('light', true)).toBe('light')
  })
  it('sin elección, sigue al sistema', () => {
    expect(resolveInitialTheme(null, true)).toBe('dark')
    expect(resolveInitialTheme(null, false)).toBe('light')
  })
  it('ignora valores guardados inválidos', () => {
    expect(resolveInitialTheme('rosa', true)).toBe('dark')
  })
})

describe('hasStoredTheme', () => {
  it('solo cuenta valores válidos como elección del usuario', () => {
    expect(hasStoredTheme('dark')).toBe(true)
    expect(hasStoredTheme('light')).toBe(true)
    expect(hasStoredTheme(null)).toBe(false)
    expect(hasStoredTheme('rosa')).toBe(false)
  })
})

describe('resolveInitialLang', () => {
  it('sin elección, sigue al navegador', () => {
    expect(resolveInitialLang(null, 'es-CO')).toBe('es')
    expect(resolveInitialLang(null, 'en-US')).toBe('en')
    expect(resolveInitialLang(null, 'fr-FR')).toBe('en')
  })
  it('usa la elección guardada', () => {
    expect(resolveInitialLang('en', 'es-CO')).toBe('en')
  })
  it('ignora valores guardados inválidos', () => {
    expect(resolveInitialLang('de', 'es-CO')).toBe('es')
  })
})
