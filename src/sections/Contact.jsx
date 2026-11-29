import { useEffect, useState } from 'react'
import { usePrefs } from '../context/usePrefs'
import { profile } from '../data/content'
import { ArrowUpIcon, CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon, MailIcon } from '../components/Icons'

export function Contact() {
  const { t } = usePrefs()
  const c = t.contact
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const id = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(id)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-stage py-24 text-[rgb(238_238_231)] md:py-32 dark:border-t dark:border-line/10">
      <div className="wrap">
        <h2 id="contact-title" className="max-w-4xl font-display text-[clamp(3rem,9vw,7rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.02em]">
          {c.heading}
        </h2>
        <p className="mt-6 max-w-[38rem] text-lg text-[rgb(176_180_168)]">{c.text}</p>

        <a href={`mailto:${profile.email}`} className="mt-10 inline-block break-all font-display text-[clamp(1.6rem,4.5vw,3rem)] font-bold text-[rgb(169_194_154)] underline decoration-1 underline-offset-[0.18em] hover:decoration-2">
          {profile.email}
        </a>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={`mailto:${profile.email}`} className="btn bg-[rgb(169_194_154)] text-[rgb(20_24_16)] hover:brightness-110">
            <MailIcon width={18} height={18} />
            {c.email}
          </a>
          <button type="button" onClick={copy} className="btn border border-white/25 hover:bg-white/10">
            {copied ? <CheckIcon width={18} height={18} /> : <CopyIcon width={18} height={18} />}
            {copied ? c.copied : c.copy}
          </button>
          <span role="status" className="sr-only">
            {copied ? c.copied : ''}
          </span>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn border border-white/25 hover:bg-white/10">
            <LinkedInIcon width={18} height={18} />
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn border border-white/25 hover:bg-white/10">
            <GitHubIcon width={18} height={18} />
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const { t } = usePrefs()
  return (
    <footer className="bg-stage text-[rgb(176_180_168)]">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-8 text-sm">
        <p>
          © {new Date().getFullYear()} · {t.footer.made}
        </p>
        <a href="#top" className="inline-flex items-center gap-1.5 hover:text-white">
          <ArrowUpIcon width={16} height={16} />
          {t.footer.top}
        </a>
      </div>
    </footer>
  )
}
