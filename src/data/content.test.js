import { describe, it, expect } from 'vitest'
import { content } from './content'

// Devuelve la "forma" de un valor: claves de objetos y longitud de arreglos.
const shape = (v) => {
  if (Array.isArray(v)) return v.map(shape)
  if (v && typeof v === 'object') {
    return Object.fromEntries(Object.keys(v).sort().map((k) => [k, shape(v[k])]))
  }
  return typeof v
}

describe('content', () => {
  it('español e inglés tienen exactamente la misma estructura', () => {
    expect(shape(content.en)).toEqual(shape(content.es))
  })
  it('las cifras de proyectos y certificaciones salen de las listas', () => {
    for (const lang of ['es', 'en']) {
      const c = content[lang]
      expect(c.stats[1].value).toBe(String(c.projects.featured.length + c.projects.more.length))
      expect(c.stats[2].value).toBe(String(c.education.certs.length))
    }
  })
  it('la etiqueta del grupo de idioma está en el idioma de la página', () => {
    expect(content.es.nav.langGroup).toBe('Idioma')
    expect(content.en.nav.langGroup).toBe('Language')
  })
  it('no publica datos sensibles', () => {
    const all = JSON.stringify(content)
    expect(all).not.toMatch(/1078118318|1\.078\.118\.318|Carrera 9|3122344119|salario|salary/i)
  })
})
