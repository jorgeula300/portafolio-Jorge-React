export const THEMES = ['light', 'dark']
export const LANGS = ['es', 'en']

export function resolveInitialTheme(stored, prefersDark) {
  if (THEMES.includes(stored)) return stored
  return prefersDark ? 'dark' : 'light'
}

export function resolveInitialLang(stored, navLang) {
  if (LANGS.includes(stored)) return stored
  return String(navLang || '').toLowerCase().startsWith('es') ? 'es' : 'en'
}

// ¿El visitante eligió un tema? Si no, la página sigue al sistema en vivo.
export function hasStoredTheme(stored) {
  return THEMES.includes(stored)
}
