// Sección con título a la izquierda (en pantallas grandes) y contenido a la derecha.
export default function Section({ id, title, children, wide = false }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line/10 py-20 md:py-28">
      <div className={`wrap ${wide ? '' : 'grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:gap-16'}`}>
        <h2 id={`${id}-title`} className={`section-title ${wide ? 'mb-12 max-w-3xl' : 'lg:sticky lg:top-24 lg:self-start'}`}>
          {title}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}
