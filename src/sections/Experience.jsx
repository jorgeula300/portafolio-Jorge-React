import { usePrefs } from '../context/usePrefs'
import Section from '../components/Section'

function Jobs({ items }) {
  return (
    <ol className="divide-y divide-line/10 border-y border-line/10">
      {items.map((job) => (
        <li key={job.company + job.period} className="grid gap-3 py-8 sm:grid-cols-[11rem_1fr] sm:gap-8">
          <div className="text-sm text-muted">
            <p className="font-medium tabular-nums text-ink/80">{job.period}</p>
            <p>{job.place}</p>
          </div>
          <div>
            <h3 className="font-display text-[1.75rem] font-bold uppercase leading-tight">{job.role}</h3>
            <p className="mt-0.5 font-semibold text-accent">{job.company}</p>
            <ul className="mt-4 space-y-2 text-muted">
              {job.points.map((pt) => (
                <li key={pt} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent/70">
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  )
}

export default function Experience() {
  const { t } = usePrefs()
  const e = t.experience
  return (
    <Section id="experience" title={e.heading}>
      <Jobs items={e.items} />
      <h3 className="mb-2 mt-14 font-display text-xl font-bold uppercase tracking-wide text-muted">{e.otherTitle}</h3>
      <Jobs items={e.other} />
    </Section>
  )
}
