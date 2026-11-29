import { usePrefs } from '../context/usePrefs'
import Section from '../components/Section'

export default function About() {
  const { t } = usePrefs()
  const a = t.about
  return (
    <Section id="about" title={a.heading}>
      <div className="max-w-[40rem] space-y-5 text-lg">
        {a.paragraphs.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>
      <div className="mt-12 grid gap-10 sm:grid-cols-2">
        <div>
          <h3 className="mb-3 font-display text-xl font-bold uppercase tracking-wide text-muted">{a.languagesTitle}</h3>
          <ul className="space-y-1.5">
            {a.languages.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-display text-xl font-bold uppercase tracking-wide text-muted">{a.softTitle}</h3>
          <ul className="flex flex-wrap gap-2">
            {a.soft.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
