import { createContext, useContext } from 'react'

export const PrefsContext = createContext(null)

export function usePrefs() {
  const ctx = useContext(PrefsContext)
  if (!ctx) throw new Error('usePrefs debe usarse dentro de <PrefsProvider>')
  return ctx
}
