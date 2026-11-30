// Genera el CV en PDF (español e inglés) a partir de src/data/content.js,
// para que el CV y el portafolio digan siempre lo mismo.
// Uso: node scripts/build-cv.mjs   → public/CV-es.pdf y public/CV-en.pdf
import { writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'
import { content, profile, skillGroups, projectMeta } from '../src/data/content.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'cv')
mkdirSync(outDir, { recursive: true })

// Datos que solo van en el CV (no en la web).
const cvOnly = {
  phone: '+57 312 234 4119',
  site: 'https://portafolio-jorge-react.vercel.app/',
  city: { es: 'Quibdó, Chocó, Colombia', en: 'Quibdó, Chocó, Colombia' },
  labels: {
    es: { profile: 'Perfil', experience: 'Experiencia', other: 'Otra experiencia', projects: 'Proyectos destacados', skills: 'Habilidades', education: 'Educación', certs: 'Certificaciones', languages: 'Idiomas', soft: 'Competencias' },
    en: { profile: 'Profile', experience: 'Experience', other: 'Other experience', projects: 'Selected projects', skills: 'Skills', education: 'Education', certs: 'Certifications', languages: 'Languages', soft: 'Strengths' },
  },
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const host = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
const fontUrl = (f) => pathToFileURL(path.join(root, 'public', 'fonts', f)).href

function render(lang) {
  const t = content[lang]
  const L = cvOnly.labels[lang]
  const job = (j) => `
    <article class="job">
      <div class="job-head"><h3>${esc(j.role)}</h3><span class="when">${esc(j.period)}</span></div>
      <p class="org">${esc(j.company)} · ${esc(j.place)}</p>
      <ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
    </article>`
  const groupNames = t.skills.groups

  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
<title>CV · ${esc(profile.name)}</title>
<style>
@font-face{font-family:'Display';src:url('${fontUrl('big-shoulders-display-latin.woff2')}') format('woff2');font-weight:100 900}
@font-face{font-family:'Display';src:url('${fontUrl('big-shoulders-display-latin-ext.woff2')}') format('woff2');font-weight:100 900;unicode-range:U+0100-02BA,U+1E00-1EFF}
@font-face{font-family:'Body';src:url('${fontUrl('schibsted-grotesk-latin.woff2')}') format('woff2');font-weight:400 900}
@font-face{font-family:'Body';src:url('${fontUrl('schibsted-grotesk-latin-ext.woff2')}') format('woff2');font-weight:400 900;unicode-range:U+0100-02BA,U+1E00-1EFF}
@page{size:Letter;margin:.4in 0}
*{box-sizing:border-box;margin:0;padding:0}
:root{--ink:#171a15;--muted:#545a4f;--line:#d9d8cf;--accent:#46683d;--stage:#1f1f1f;--paper:#f3f2ec}
html{background:linear-gradient(to right,var(--stage) 2.35in,#fff 2.35in)}
html,body{font-family:'Body',sans-serif;color:var(--ink);font-size:8.9pt;line-height:1.42;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:8.5in;display:grid;grid-template-columns:2.35in 1fr}
aside{color:#eeeee7;padding:0 .3in}
main{padding:0 .42in 0 .38in}
.job,.proj,.row,.sk-group{break-inside:avoid}
.p2{break-before:page}
.blk{break-inside:avoid}
.blk.p2 h2{margin-top:0}
.photo{width:100%;aspect-ratio:1;object-fit:cover;object-position:50% 8%;border-radius:10px;display:block;margin-bottom:14px}
h1{font-family:'Display';font-weight:800;text-transform:uppercase;line-height:1.15;font-size:29pt}
h1 span{display:block}
h1 .last{color:#a9c29a}
.role{font-family:'Display';font-weight:700;text-transform:uppercase;font-size:12.5pt;margin-top:8px;line-height:1.1}
.role span{display:block;color:#a6aa9e}
aside h2{font-family:'Display';font-weight:800;text-transform:uppercase;font-size:11.5pt;color:#a9c29a;margin:16px 0 6px;letter-spacing:.02em}
aside p,aside li{color:#d6d7cf}
aside ul{list-style:none}
aside li{margin-bottom:3px}
.contact{display:flex;flex-wrap:wrap;gap:2px 14px;font-size:8.4pt;color:var(--muted);padding-bottom:9px;margin-bottom:12px;border-bottom:1px solid var(--line)}
.contact span{white-space:nowrap}
.contact a{color:var(--ink);text-decoration:none}
.contact b{color:var(--accent);font-weight:600}
.chips{display:flex;flex-wrap:wrap;gap:3px 4px}
.chips span{border:1px solid rgba(238,238,231,.28);border-radius:99px;padding:1px 7px;font-size:7.6pt;color:#e6e6df}
.sk-group{margin-bottom:7px}
.sk-group b{display:block;font-weight:600;font-size:7.8pt;color:#a6aa9e;margin-bottom:3px;text-transform:uppercase;letter-spacing:.04em}
main h2{font-family:'Display';font-weight:800;text-transform:uppercase;font-size:15pt;line-height:1;margin:15px 0 7px;padding-bottom:4px;border-bottom:1.5px solid var(--ink)}
main h2:first-child,.contact+h2{margin-top:0}
.summary{color:var(--ink)}
.summary p+p{margin-top:5px}
.job{padding:6px 0;border-bottom:1px solid var(--line)}
.job:last-child{border-bottom:0}
.job-head{display:flex;justify-content:space-between;gap:10px;align-items:baseline}
h3{font-family:'Display';font-weight:700;text-transform:uppercase;font-size:11.5pt;line-height:1.1}
.when{font-size:8pt;color:var(--muted);white-space:nowrap;font-variant-numeric:tabular-nums}
.org{color:var(--accent);font-weight:600;font-size:8.6pt;margin:1px 0 3px}
.job ul{padding-left:12px;color:var(--muted)}
.job li{margin-bottom:1.5px}
.job li::marker{color:var(--accent)}
.proj{display:grid;grid-template-columns:1.55in 1fr;gap:10px;padding:4px 0;border-bottom:1px solid var(--line)}
.proj:last-child{border-bottom:0}
.proj b{font-weight:700}
.proj .stack{color:var(--muted);font-size:7.8pt}
.proj .pname{color:var(--ink);font-weight:700;text-decoration:none}
.more{margin-top:6px;color:var(--muted)}
.more a{color:var(--accent);font-weight:600;text-decoration:none}
.rows .row{display:flex;justify-content:space-between;gap:10px;padding:2.5px 0;border-bottom:1px solid var(--line)}
.rows .row:last-child{border-bottom:0}
.rows .row span:last-child{color:var(--muted);white-space:nowrap;font-variant-numeric:tabular-nums}
.rows small{color:var(--muted)}
.license{margin-top:5px;color:var(--accent);font-weight:600}
</style></head><body><div class="page">
<aside>
  <img class="photo" src="${pathToFileURL(path.join(root, 'public', 'jorge.webp')).href}" alt="">
  <h1><span>Jorge Luis</span> <span class="last">Sánchez Mendoza</span></h1>
  <p class="role">${esc(t.hero.role)}<span>${esc(t.hero.title)}</span></p>

  <h2>${L.skills}</h2>
  ${Object.entries(skillGroups)
    .map(([k, items]) => `<div class="sk-group"><b>${esc(groupNames[k])}</b><div class="chips">${items.map((i) => `<span>${esc(i)}</span>`).join('')}</div></div>`)
    .join('')}

  <div class="blk p2"><h2>${L.languages}</h2>
  <ul>${t.about.languages.map((l) => `<li>${esc(l)}</li>`).join('')}</ul></div>

  <div class="blk"><h2>${L.soft}</h2>
  <ul>${t.about.soft.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>
</aside>

<main>
  <p class="contact">
    <span><a href="mailto:${profile.email}">${esc(profile.email)}</a></span>
    <span>${esc(cvOnly.phone)}</span>
    <span>${esc(cvOnly.city[lang])}</span>
    <span><b>${lang === 'es' ? 'Portafolio' : 'Portfolio'}:</b> <a href="${cvOnly.site}">${esc(host(cvOnly.site))}</a></span>
    <span><b>LinkedIn:</b> <a href="${profile.linkedin}">${esc(host(profile.linkedin))}</a></span>
    <span><b>GitHub:</b> <a href="${profile.github}">${esc(host(profile.github))}</a></span>
  </p>
  <h2>${L.profile}</h2>
  <div class="summary"><p>${esc(t.hero.pitch)}</p><p>${esc(t.about.paragraphs[2])}</p></div>

  <h2>${L.experience}</h2>
  ${t.experience.items.map(job).join('')}
  ${t.experience.other.map(job).join('')}

  <h2 class="p2">${L.projects}</h2>
  ${t.projects.featured
    .map((p) => `<div class="proj"><div><a class="pname" href="${projectMeta[p.id].demo}">${esc(p.name)}</a><br><span class="stack">${esc(p.stack.join(' · '))}</span></div><div>${esc(p.desc)}</div></div>`)
    .join('')}
  <p class="more">${lang === 'es' ? 'Más proyectos' : 'More projects'}: ${t.projects.more.map((p) => esc(p.name)).join(' · ')} — <a href="${profile.github}">${esc(host(profile.github))}</a></p>

  <h2>${L.education}</h2>
  <div class="rows">
    ${t.education.degrees.map((d) => `<div class="row"><span><b>${esc(d.title)}</b> · <small>${esc(d.org)}</small></span><span>${esc(d.year)}</span></div>`).join('')}
  </div>
  <p class="license">${esc(t.education.license)}</p>

  <h2>${L.certs}</h2>
  <div class="rows">
    ${t.education.certs.map((c) => `<div class="row"><span>${esc(c.title)} · <small>${esc(c.org)}</small></span><span>${esc(c.year)}</span></div>`).join('')}
  </div>
</main>
</div></body></html>`
}

const browsers = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
]
const browser = browsers.find(existsSync)
if (!browser) throw new Error('No se encontró Edge ni Chrome para imprimir el PDF')

for (const lang of ['es', 'en']) {
  const html = path.join(outDir, `cv-${lang}.html`)
  const pdf = path.join(root, 'public', `CV-${lang}.pdf`)
  writeFileSync(html, render(lang))
  execFileSync(browser, [
    '--headless=new',
    '--disable-gpu',
    '--allow-file-access-from-files',
    '--no-pdf-header-footer',
    `--print-to-pdf=${pdf}`,
    pathToFileURL(html).href,
  ])
  checkReadable(pdf, lang)
  console.log('✓', path.relative(root, pdf))
}

// Comprueba que un lector automático (ATS) pueda leer el nombre y los enlaces.
// Usa pdftotext (poppler); si no está instalado, solo avisa.
function checkReadable(pdf, lang) {
  let text
  try {
    text = execFileSync('pdftotext', ['-enc', 'UTF-8', pdf, '-'], { encoding: 'utf8' })
  } catch {
    console.warn(`  (sin pdftotext: no se verificó la lectura de ${path.basename(pdf)})`)
    return
  }
  const flat = text.replace(/\s+/g, ' ')
  const must = ['JORGE LUIS', 'SÁNCHEZ MENDOZA', profile.email, host(cvOnly.site), host(profile.linkedin), host(profile.github)]
  const missing = must.filter((m) => !flat.toUpperCase().includes(m.toUpperCase()))
  if (missing.length) {
    throw new Error(`CV ${lang}: un ATS no leería correctamente: ${missing.join(' | ')}`)
  }
}
