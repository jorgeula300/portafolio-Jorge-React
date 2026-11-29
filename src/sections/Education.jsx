import { usePrefs } from '../context/usePrefs'
import Section from '../components/Section'
import { CheckIcon } from '../components/Icons'

export default function Education() {
  const { t } = usePrefs()
  const e = t.education
  return (
    <Section id="education" title={e.heading}>
      <h3 className="mb-4 font-display text-xl font-bold uppercase tracking-wide text-muted">{e.degreesTitle}</h3>
      <ul className="space-y-5">
        {e.degrees.map((d) => (
          <li key={d.title} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <div>
              <p className="font-display text-[1.75rem] font-bold uppercase leading-tight">{d.title}</p>
              <p className="text-muted">{d.org}</p>
            </div>
            <p className="text-sm tabular-nums text-muted">{d.year}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 flex items-start gap-3 rounded-2xl border border-accent/40 bg-accent/10 px-4 py-3">
        <CheckIcon className="mt-0.5 shrink-0 text-accent" />
        <span>{e.license}</span>
      </p>

      <h3 className="mb-2 mt-14 font-display text-xl font-bold uppercase tracking-wide text-muted">{e.certsTitle}</h3>
      <ul className="divide-y divide-line/10 border-y border-line/10">
        {e.certs.map((c) => (
          <li key={c.title} className="grid grid-cols-[1fr_auto] gap-x-6 py-4">
            <p className="font-medium">{c.title}</p>
            <p className="row-span-2 text-sm tabular-nums text-muted">{c.year}</p>
            <p className="text-sm text-muted">{c.org}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
