import { usePrefs } from '../context/usePrefs'
import { skillGroups } from '../data/content'
import Section from '../components/Section'

export default function Skills() {
  const { t } = usePrefs()
  const s = t.skills
  return (
    <Section id="skills" title={s.heading}>
      <dl className="divide-y divide-line/10 border-y border-line/10">
        {Object.entries(skillGroups).map(([key, items]) => (
          <div key={key} className="grid gap-4 py-7 sm:grid-cols-[11rem_1fr] sm:gap-8">
            <dt className="font-display text-xl font-bold uppercase tracking-wide">{s.groups[key]}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
