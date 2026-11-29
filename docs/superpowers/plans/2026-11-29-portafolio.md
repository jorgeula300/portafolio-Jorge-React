# Portafolio — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rehacer el portafolio como una sola página bilingüe (ES/EN) con modo claro/oscuro, orientada a conseguir empleo como Desarrollador Full Stack.

**Architecture:** React + Vite + Tailwind (ya existentes). Todo el texto vive en `src/data/content.js` con forma `{ es: {...}, en: {...} }`. Un contexto `PrefsProvider` guarda idioma y tema (localStorage + preferencia del sistema) y aplica la clase `dark` en `<html>`. Cada sección es un componente en `src/sections/`.

**Tech Stack:** React 18, Vite 5, Tailwind 3 (`darkMode: 'class'`), Vitest para lógica pura.

**Spec:** `docs/superpowers/specs/2026-11-29-portafolio-design.md`

## Global Constraints
- Nunca publicar cédula, dirección exacta, salarios ni imágenes de documentos.
- CV descargable: `public/CV.pdf` (el existente).
- Contacto: `Jorgeula300@gmail.com`, LinkedIn `https://www.linkedin.com/in/jorge-luis-sanchez-mendoza-26a0a1245/`, GitHub `https://github.com/jorgeula300`. Sin teléfono.
- Todo texto visible sale de `content.js`; ES y EN deben tener exactamente las mismas claves.
- Foto: `public/jorge.webp` (copiada de la imagen que envió el usuario).
- Sin Redux ni React Router (se eliminan con sus archivos y los `*En.jsx`).

## Review Focus
1. Primera visita sin preferencia guardada → tema según `prefers-color-scheme`; idioma según `navigator.language` (es* → es, si no en).
2. Clave de traducción faltante en un idioma → test de paridad lo detecta.
3. Pantalla de 360 px → nada se desborda horizontalmente; menú móvil usable.
4. Recarga tras cambiar tema/idioma → se conserva la elección y no hay destello del tema equivocado (script inline en `index.html`).
5. `prefers-reduced-motion` → sin animaciones de entrada.

---

### Task 1: Base — contenido, preferencias y limpieza

**Files:**
- Create: `src/data/content.js`, `src/context/Prefs.jsx`, `src/lib/prefs.js`, `src/lib/prefs.test.js`, `src/data/content.test.js`
- Modify: `package.json`, `tailwind.config.cjs`, `index.html`, `src/main.jsx`, `src/App.jsx`
- Delete: `src/store/**`, `src/pages/**`, `src/pagesEN/**`, `src/components/**`, `src/json/**`, `src/App.css`

**Interfaces:**
- Produces: `resolveInitialTheme(stored: string|null, prefersDark: boolean) => 'light'|'dark'`; `resolveInitialLang(stored: string|null, navLang: string) => 'es'|'en'` (en `src/lib/prefs.js`); `usePrefs() => { lang, setLang, theme, toggleTheme, t }` donde `t` es `content[lang]`.

- [ ] Step 1: Instalar `vitest` (dev), quitar `@reduxjs/toolkit`, `react-redux`, `react-router-dom`; añadir script `"test": "vitest run"`.
- [ ] Step 2: Tests: `resolveInitialTheme('dark', false) === 'dark'`, `resolveInitialTheme(null, true) === 'dark'`, `resolveInitialTheme(null, false) === 'light'`; `resolveInitialLang(null,'es-CO') === 'es'`, `resolveInitialLang(null,'en-US') === 'en'`, `resolveInitialLang('en','es-CO') === 'en'`; paridad recursiva de claves entre `content.es` y `content.en`.
- [ ] Step 3: Ejecutar `npm test` → FALLA.
- [ ] Step 4: Implementar `prefs.js`, `content.js` (todo el contenido de la hoja de vida + LinkedIn), `Prefs.jsx`; script inline en `index.html` que aplica `dark` antes de pintar; `darkMode: 'class'`.
- [ ] Step 5: `npm test` → PASA; `npm run build` → sin errores.

### Task 2: Secciones

**Files:** Create `src/sections/{Navbar,Hero,Stats,About,Experience,Projects,Skills,Education,Contact,Footer}.jsx`; Modify `src/App.jsx`, `src/index.css`.

**Interfaces:** Consumes `usePrefs()`.

- [ ] Step 1: Implementar secciones según el spec (Navbar con anclas, toggle de idioma y tema, menú móvil; Proyectos: 5 destacados + resto compacto con enlaces demo/repo).
- [ ] Step 2: `npm run build` y `npm run lint` → sin errores.

### Task 3: Pulido visual y verificación
- [ ] Step 1: Pasar el skill Impeccable (`polish`/`audit`) sobre la página.
- [ ] Step 2: Verificar en navegador: claro/oscuro, ES/EN, 360 px y escritorio, recarga conserva preferencias, enlaces funcionan.
