import { useEffect, useState } from 'react'
import { usePrefs } from '../context/usePrefs'
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from '../components/Icons'

const LINKS = ['about', 'experience', 'projects', 'skills', 'education', 'contact']

function LangSwitch() {
  const { lang, setLang, t } = usePrefs()
  return (
    <div role="group" aria-label={t.nav.langGroup} className="flex rounded-full border border-line/20 p-0.5 text-xs font-semibold">
      {['es', 'en'].map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          aria-label={l === 'es' ? 'Español' : 'English'}
          lang={l}
          className={`rounded-full px-2.5 py-1.5 uppercase tracking-wide transition ${
            lang === l ? 'bg-ink text-ground' : 'text-muted hover:text-ink'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  )
}

function ThemeToggle() {
  const { theme, toggleTheme, t } = usePrefs()
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? t.nav.themeToLight : t.nav.themeToDark}
      title={dark ? t.nav.themeToLight : t.nav.themeToDark}
      className="grid h-9 w-9 place-items-center rounded-full border border-line/20 text-ink transition hover:bg-raised"
    >
      {dark ? <SunIcon width={18} height={18} /> : <MoonIcon width={18} height={18} />}
    </button>
  )
}

export default function Navbar() {
  const { t } = usePrefs()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color] duration-300 ${
        scrolled || open ? 'border-b border-line/10 bg-ground/90 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav className="wrap flex h-16 items-center justify-between gap-4" aria-label={t.nav.main}>
        <a href="#top" className="font-display text-2xl font-extrabold uppercase tracking-tight text-ink">
          Jorge<span className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-7 text-[0.95rem] text-muted lg:flex">
          {LINKS.map((id) => (
            <li key={id}>
              <a href={`#${id}`} className="transition hover:text-ink">
                {t.nav[id]}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LangSwitch />
          <ThemeToggle />
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full border border-line/20 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.close : t.nav.menu}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <CloseIcon width={18} height={18} /> : <MenuIcon width={18} height={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="wrap flex flex-col pb-4 lg:hidden">
          {LINKS.map((id) => (
            <li key={id} className="border-t border-line/10">
              <a href={`#${id}`} onClick={() => setOpen(false)} className="block py-3 font-display text-2xl font-bold uppercase">
                {t.nav[id]}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
