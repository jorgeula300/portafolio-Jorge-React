# Portafolio de Jorge Luis Sánchez Mendoza — Diseño

## Intención
Un portafolio para conseguir empleo como Desarrollador Full Stack (Colombia: presencial, híbrido o remoto).
Lo leen reclutadores y líderes técnicos: en 30 segundos deben saber quién es, qué sabe hacer, qué ha hecho y cómo contactarlo.

## Metas
- Presentarlo como **Desarrollador Full Stack · Ingeniero de Sistemas** (fuerte en React / Next.js).
- Modo claro y oscuro (respeta el sistema, recuerda la elección).
- Español e inglés con un solo sistema de traducción (sin páginas duplicadas).
- Contenido de la hoja de vida + LinkedIn: experiencia, proyectos, habilidades, formación, certificaciones, idiomas.

## No-metas
- Formulario de contacto con backend, blog o CMS.
- Migrar a otro framework.

## Anti-metas
- Publicar datos sensibles: cédula, dirección exacta, salarios, imágenes de documentos.
- Aspecto de plantilla genérica ("AI slop"): gradientes morados, tarjetas dentro de tarjetas, Inter por todas partes.

## Enfoques considerados
1. **Rehacer en el mismo repo (React + Vite + Tailwind), una página, diccionario i18n propio** — elegido: aprovecha lo existente, poco riesgo, despliegue igual en Vercel.
2. Migrar a Next.js / Astro — algo mejor de SEO, pero mucho más cambio del necesario.
3. Parchear la estructura actual — mantiene la duplicación ES/EN y el diseño anterior.

## Decisiones
- Secciones: Inicio (foto, titular, "Disponible", CV, contacto, LinkedIn, GitHub) · Cifras · Sobre mí · Experiencia (línea de tiempo) · Proyectos (5 destacados + resto compacto) · Habilidades por grupo · Formación y certificaciones · Contacto · Pie.
- Contacto: correo y LinkedIn (sin teléfono en la web; el CV descargable ya lo trae).
- CV descargable: `public/CV.pdf` existente (no el PDF con documento de identidad).
- Visual: base oscura que combina con la foto; acento verde salvia/menta (camiseta + marca anterior).
- Redux, React Router y los componentes `*En.jsx` se eliminan: el estado de tema e idioma va en un contexto pequeño.

## Para el constructor (decisiones mías)
Tipografía, escala, animaciones y textos exactos; pulido con el skill Impeccable.
