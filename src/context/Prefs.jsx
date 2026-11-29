import { useCallback, useEffect, useMemo, useState } from 'react'
import { content } from '../data/content'
import { hasStoredTheme, resolveInitialLang, resolveInitialTheme } from '../lib/prefs'
import { PrefsContext } from './usePrefs'

const read = (key) => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
const write = (key, value) => {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* almacenamiento bloqueado: la preferencia solo dura esta visita */
  }
}

const darkQuery = () => window.matchMedia?.('(prefers-color-scheme: dark)')

export function PrefsProvider({ children }) {
  const [theme, setTheme] = useState(() => resolveInitialTheme(read('theme'), darkQuery()?.matches))
  const [themeChosen, setThemeChosen] = useState(() => hasStoredTheme(read('theme')))
  const [lang, setLangState] = useState(() => resolveInitialLang(read('lang'), navigator.language))

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  // Mientras el visitante no elija un tema, la página sigue al sistema en vivo.
  useEffect(() => {
    const mq = darkQuery()
    if (themeChosen || !mq) return
    const onChange = (e) => setTheme(e.matches ? 'dark' : 'light')
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [themeChosen])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title =
      lang === 'es'
        ? 'Jorge Luis Sánchez Mendoza · Desarrollador Full Stack'
        : 'Jorge Luis Sánchez Mendoza · Full Stack Developer'
  }, [lang])

  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark'
    write('theme', next)
    setThemeChosen(true)
    setTheme(next)
  }, [theme])

  const setLang = useCallback((next) => {
    write('lang', next)
    setLangState(next)
  }, [])

  const value = useMemo(
    () => ({ theme, toggleTheme, lang, setLang, t: content[lang] }),
    [theme, toggleTheme, lang, setLang],
  )
  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>
}
