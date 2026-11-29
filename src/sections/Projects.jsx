import { usePrefs } from '../context/usePrefs'
import { projectMeta } from '../data/content'
import Section from '../components/Section'
import { ArrowIcon, CodeIcon } from '../components/Icons'

function Links({ id, labels, className = '' }) {
  const meta = projectMeta[id]
  return (
    <div className={`flex flex-wrap gap-x-5 gap-y-2 text-[0.95rem] font-semibold ${className}`}>
      {meta.demo && (
        <a href={meta.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-accent underline-offset-4 hover:underline">
          {labels.demo}
          <ArrowIcon width={16} height={16} />
        </a>
      )}
      {meta.repo && (
        <a href={meta.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-ink/80 underline-offset-4 hover:text-ink hover:underline">
          <CodeIcon width={16} height={16} />
          {labels.repo}
        </a>
      )}
    </div>
  )
}

export default function Projects() {
  const { t } = usePrefs()
  const p = t.projects
  return (
    <Section id="projects" title={p.heading} wide>
      <div className="space-y-20 md:space-y-28">
        {p.featured.map((proj, i) => (
          <article key={proj.id} className="grid items-center gap-8 md:grid-cols-12 md:gap-10">
            <a
              href={projectMeta[proj.id].demo}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              aria-hidden
              className={`group block overflow-hidden rounded-2xl border border-line/10 bg-raised md:col-span-7 ${i % 2 ? 'md:order-2' : ''}`}
            >
              <img
                src={projectMeta[proj.id].img}
                alt=""
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-top transition duration-500 ease-out group-hover:scale-[1.03]"
              />
            </a>
            <div className={`md:col-span-5 ${i % 2 ? 'md:order-1' : ''}`}>
              <p className="text-sm font-medium text-muted">{proj.tag}</p>
              <h3 className="mt-1 font-display text-[clamp(2rem,4vw,3rem)] font-extrabold uppercase leading-none">{proj.name}</h3>
              <p className="mt-4 text-muted">{proj.desc}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Stack">
                {proj.stack.map((s) => (
                  <li key={s} className="chip text-xs">
                    {s}
                  </li>
                ))}
              </ul>
              <Links id={proj.id} labels={p} className="mt-6" />
            </div>
          </article>
        ))}
      </div>

      <h3 className="mt-24 font-display text-3xl font-extrabold uppercase">{p.moreHeading}</h3>
      <ul className="mt-6 divide-y divide-line/10 border-y border-line/10">
        {p.more.map((proj) => (
          <li key={proj.id} className="grid gap-2 py-5 md:grid-cols-[14rem_1fr_auto] md:items-baseline md:gap-8">
            <h4 className="font-display text-2xl font-bold uppercase">{proj.name}</h4>
            <div>
              <p className="text-muted">{proj.desc}</p>
              <p className="mt-1 text-sm text-muted/80">{proj.stack.join(' · ')}</p>
            </div>
            <Links id={proj.id} labels={p} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
