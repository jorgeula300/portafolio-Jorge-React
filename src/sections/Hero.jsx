import { usePrefs } from '../context/usePrefs'
import { profile } from '../data/content'
import { ArrowIcon, DownloadIcon, GitHubIcon, LinkedInIcon } from '../components/Icons'

export default function Hero() {
  const { t, lang } = usePrefs()
  const h = t.hero

  return (
    <section id="top" className="wrap grid items-end gap-10 pt-8 md:grid-cols-2 md:gap-6 md:pt-12">
      <div className="md:pb-20">
        <p className="hero-rise mb-6 inline-flex items-center gap-2.5 rounded-full border border-line/15 px-3.5 py-1.5 text-sm text-muted">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          {h.status}
        </p>

        <h1 className="font-display font-extrabold uppercase leading-[0.86] tracking-[-0.02em]">
          <span className="sr-only">{h.hello} </span>
          <span className="name-line block text-[clamp(3.75rem,15vw,8rem)] md:text-[clamp(4rem,8.6vw,8rem)]">Jorge Luis</span>
          <span className="name-line block text-[clamp(3.75rem,15vw,8rem)] md:text-[clamp(4rem,8.6vw,8rem)] text-accent">Sánchez</span>
        </h1>

        <div className="hero-rise">
          <p className="mt-6 font-display text-[clamp(1.5rem,3vw,2.1rem)] font-bold uppercase leading-tight tracking-wide">
            {h.role}
            <span className="block text-muted">{h.title}</span>
          </p>
          <p className="mt-4 max-w-[38rem] text-lg text-muted">{h.pitch}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={profile.cv[lang]} download={`CV-Jorge-Luis-Sanchez-Mendoza-${lang.toUpperCase()}.pdf`} className="btn-primary">
              <DownloadIcon width={18} height={18} />
              {h.cv}
            </a>
            <a href="#contact" className="btn-ghost">
              {h.contact}
              <ArrowIcon width={18} height={18} />
            </a>
            <span className="mx-1 hidden h-6 w-px bg-line/20 sm:block" aria-hidden />
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-full text-muted transition hover:bg-raised hover:text-ink">
              <LinkedInIcon />
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-11 w-11 place-items-center rounded-full text-muted transition hover:bg-raised hover:text-ink">
              <GitHubIcon />
            </a>
          </div>
        </div>
      </div>

      {/* En modo oscuro el fondo de la página es el mismo gris del retrato: la foto se funde.
          En modo claro, ese gris se vuelve el marco del retrato. La foto se apoya en la línea de abajo. */}
      <figure className="mx-auto w-full max-w-[34rem] overflow-hidden rounded-t-[2rem] bg-stage md:max-w-none dark:rounded-none dark:bg-transparent">
        <img
          src={profile.photo}
          alt={h.photoAlt}
          width="2000"
          height="1330"
          className="aspect-square w-full object-cover object-top"
        />
      </figure>
    </section>
  )
}
