import { usePrefs } from '../context/usePrefs'

// Datos clave en una franja de texto, no como tablero de métricas.
export default function Facts() {
  const { t } = usePrefs()
  return (
    <div className="border-y border-line/10">
      <dl className="wrap grid grid-cols-2 md:grid-cols-4">
        {t.stats.map((s, i) => (
          <div
            key={s.label}
            className={[
              'flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-3 md:py-6',
              i % 2 === 1 ? 'border-l border-line/10 pl-5' : 'pr-5',
              i >= 2 ? 'border-t border-line/10 md:border-t-0' : '',
              i === 2 ? 'md:border-l md:pl-5' : '',
              i > 0 ? 'md:pl-6' : '',
            ].join(' ')}
          >
            <dt className="order-2 text-sm leading-snug text-muted">{s.label}</dt>
            <dd className="order-1 font-display text-3xl font-extrabold tabular-nums text-accent">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
