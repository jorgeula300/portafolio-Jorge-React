// Todo el texto visible del portafolio. `es` y `en` deben tener la misma estructura
// (lo verifica content.test.js). Datos que no cambian con el idioma van en `profile`.

export const profile = {
  name: 'Jorge Luis Sánchez Mendoza',
  shortName: 'Jorge Sánchez',
  email: 'Jorgeula300@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jorge-luis-sanchez-mendoza-26a0a1245/',
  github: 'https://github.com/jorgeula300',
  cv: { es: '/CV-es.pdf', en: '/CV-en.pdf' }, // se generan con `npm run cv`
  photo: '/jorge.webp',
}

const projectLinks = {
  revocatometro: { img: '/revocatometro.png', demo: 'https://revocatometro-latinoamericano.network/', repo: '' },
  potenciafro: { img: '/PotenciAfro.png', demo: 'https://potenciafroconectatech.com/', repo: '' },
  finco: { img: '/FinCo.png', demo: 'https://bank-landing-kappa.vercel.app/', repo: 'https://github.com/jorgeula300/bank-landing' },
  virtualpet: { img: '/VirtualPet.png', demo: 'https://front-virtual-pet.vercel.app/', repo: 'https://github.com/jorgeula300/front-virtual-pet' },
  hotels: { img: '/estadia.png', demo: 'https://hotels-jorge.vercel.app/', repo: 'https://github.com/jorgeula300/hoteles-Jorge' },
  sinecio: { img: '/sinecioM.png', demo: 'https://movimientosineciomina.org/', repo: '' },
  wordwise: { img: '/Wordwise.png', demo: 'https://wordwise-ruby.vercel.app/', repo: 'https://github.com/jorgeula300/prueba-tecnica-jorge' },
  rickmorty: { img: '/Rick-and-morty-app.png', demo: 'https://rick-and-morty-app-jorge.vercel.app/', repo: 'https://github.com/jorgeula300/Rick-and-Morty-App-Jorge' },
  users: { img: '/Registro-usuarios.png', demo: 'https://registro-usuarios-jorge.vercel.app/', repo: 'https://github.com/jorgeula300/registro-Usuarios-Jorge' },
  poke: { img: '/poke-app.png', demo: 'https://poke-app-jorge.vercel.app/', repo: 'https://github.com/jorgeula300/poke-app-Jorge' },
}

export const projectMeta = projectLinks

const stacks = {
  revocatometro: ['Next.js 15', 'React 19', 'Tailwind CSS', 'PostgreSQL', 'Docker'],
  potenciafro: ['WordPress', 'WooCommerce', 'TutorLMS', 'Elementor', 'Ultimate Member'],
  finco: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit'],
  virtualpet: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit', 'React Hook Form'],
  hotels: ['React', 'Vite', 'Tailwind CSS', 'Redux Toolkit', 'React Router', 'React Hook Form'],
  sinecio: ['WordPress', 'Elementor'],
  wordwise: ['Next.js', 'TypeScript', 'Tailwind CSS'],
  rickmorty: ['React', 'Tailwind CSS'],
  users: ['React', 'Tailwind CSS'],
  poke: ['React', 'Redux Toolkit', 'React Router'],
}

export const skillGroups = {
  frontend: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Redux Toolkit', 'Bootstrap'],
  backend: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Sequelize', 'Prisma', 'REST APIs', 'GraphQL'],
  cms: ['WordPress', 'WooCommerce', 'Elementor', 'TutorLMS', 'Ultimate Member'],
  tools: ['Git', 'GitHub', 'Docker', 'Vercel', 'Jira', 'Scrum'],
}

const es = {
  nav: {
    about: 'Sobre mí',
    experience: 'Experiencia',
    projects: 'Proyectos',
    skills: 'Habilidades',
    education: 'Formación',
    contact: 'Contacto',
    menu: 'Abrir menú',
    close: 'Cerrar menú',
    themeToLight: 'Cambiar a modo claro',
    themeToDark: 'Cambiar a modo oscuro',
    langGroup: 'Idioma',
    main: 'Principal',
    skip: 'Ir al contenido',
  },
  hero: {
    status: 'Disponible para trabajar · Colombia y remoto',
    hello: 'Hola, soy',
    role: 'Desarrollador Full Stack',
    title: 'Ingeniero de Sistemas',
    pitch: 'Construyo aplicaciones web rápidas y fáciles de usar con React y Next.js, y las conecto a APIs con Node.js y PostgreSQL. Más de dos años llevando interfaces del diseño a producción.',
    cv: 'Descargar CV',
    contact: 'Hablemos',
    photoAlt: 'Foto de Jorge Luis Sánchez Mendoza sonriendo',
  },
  stats: [
    { value: '2+', label: 'años como desarrollador' },
    { value: '9', label: 'proyectos publicados' },
    { value: '8', label: 'certificaciones' },
    { value: 'COPNIA', label: 'matrícula profesional vigente' },
  ],
  about: {
    heading: 'Interfaces que la gente entiende a la primera.',
    paragraphs: [
      'Soy Ingeniero de Sistemas de la Fundación Universitaria Claretiana y desarrollador Full Stack formado en Academlo. Nací y trabajo en Quibdó, Chocó, y he colaborado con equipos de Medellín y de todo el país en modalidad híbrida y remota.',
      'En CT+i Ingeniería pasé dos años y medio construyendo y manteniendo aplicaciones con React y Next.js: renderizado en servidor, consumo de APIs REST y GraphQL, manejo de estado y despliegues en Vercel. En PotenciAfro lideré el frontend de un marketplace con tienda, cursos y bolsa de talento para la comunidad afrodescendiente.',
      'También he capacitado a docentes y estudiantes en plataformas tecnológicas y tengo diplomados en docencia universitaria y pedagogía: sé explicar lo técnico a personas no técnicas, algo que valoran los equipos y los clientes.',
    ],
    languagesTitle: 'Idiomas',
    languages: ['Español — nativo', 'Inglés — básico (A2)'],
    softTitle: 'Cómo trabajo',
    soft: ['Trabajo en equipo', 'Resolución de problemas', 'Comunicación clara', 'Adaptabilidad', 'Aprendizaje continuo', 'Capacitación de usuarios'],
  },
  experience: {
    heading: 'Dónde he trabajado',
    items: [
      {
        role: 'Desarrollador Full Stack · Prestación de servicios',
        company: 'Revocatómetro Latinoamericano',
        period: '30 oct. 2026 – actualidad',
        place: 'Remoto',
        points: [
          'Observatorio en producción: Next.js 15, React 19, PostgreSQL 16, SSR y 19 APIs REST.',
          'Carga masiva de Excel por streaming (1.279 procesos, 8 países); panel admin con 2FA.',
          'Despliegue en VPS con Docker, Traefik y SSL; SEO técnico y mapa interactivo.',
        ],
      },
      {
        role: 'Desarrollador Front End · Profesional líder',
        company: 'PotenciAfro',
        period: 'oct. 2024 – dic. 2024',
        place: 'Medellín · Híbrido',
        points: [
          'Lideré el frontend del marketplace AfroConecta-Tech: tienda en línea, oferta de cursos y bolsa de talento.',
          'Maqueté interfaces con HTML, CSS, JavaScript y Bootstrap sobre CodeIgniter y Laravel; apoyé funcionalidades con C#, SQL y Flutter.',
          'Validé formularios y ejecuté pruebas de funcionalidad y seguridad en la plataforma y en WordPress.',
          'Desarrollé el sitio web del Movimiento Sinecio Mina.',
        ],
      },
      {
        role: 'Desarrollador Front End',
        company: 'CT+i Ingeniería S.A.S.',
        period: 'jun. 2022 – dic. 2024',
        place: 'Quibdó · Híbrido',
        points: [
          'Desarrollé interfaces de usuario con React JS.',
          'Implementé rutas dinámicas, renderizado en servidor (SSR) y generación estática (SSG) con Next.js.',
          'Consumí APIs REST y GraphQL y manejé estado con React Context y Redux.',
          'Integré servicios externos, desplegué en Vercel y apliqué Git, pruebas y documentación técnica.',
        ],
      },
      {
        role: 'Asistente de procesos tecnológicos',
        company: 'Universidad Tecnológica del Chocó',
        period: 'mar. 2024 – sep. 2024',
        place: 'Quibdó · Híbrido',
        points: [
          'Capacité y di soporte técnico sobre las plataformas que registran los procesos académicos de colegios oficiales del Chocó.',
          'Apoyé un programa de formación permanente con cursos en línea masivos (MOOC) como soporte de segundo nivel.',
          'Elaboré informes de ejecución del proyecto.',
        ],
      },
    ],
    otherTitle: 'Otra experiencia',
    other: [
      {
        role: 'Auditor de cartera',
        company: 'Sinergia Solutions S.A.S.',
        period: 'ago. 2025 – sep. 2025',
        place: 'Quibdó · Presencial',
        points: [
          'Gestión de cobro, registro y conciliación de cartera.',
          'Control documental y administrativo; apoyo al área de crédito.',
        ],
      },
    ],
  },
  projects: {
    heading: 'Trabajo seleccionado',
    demo: 'Ver sitio',
    repo: 'Código',
    moreHeading: 'Más proyectos',
    featured: [
      { id: 'revocatometro', name: 'Revocatómetro Latinoamericano', tag: 'Proyecto profesional', desc: 'Observatorio académico de la revocatoria del mandato en 8 países: 1.279 procesos con buscador, filtros, gráficos, mapa interactivo y biblioteca de PDF. Panel de administración con verificación en 2 pasos y carga masiva de Excel en tiempo real.', stack: stacks.revocatometro },
      { id: 'potenciafro', name: 'PotenciAfro Marketplace', tag: 'Proyecto profesional', desc: 'Marketplace con tienda en línea, cursos y una bolsa de talento para conectar a profesionales afrodescendientes con oportunidades. Construido en equipo.', stack: stacks.potenciafro },
      { id: 'finco', name: 'FinCo', tag: 'Next.js · TypeScript', desc: 'Landing de un banco ficticio que presenta sus productos financieros de forma clara y amigable, con estado global en Redux Toolkit.', stack: stacks.finco },
      { id: 'virtualpet', name: 'Virtual Pet', tag: 'Next.js · TypeScript', desc: 'Veterinaria en línea: horarios libres a la vista, portal de clientes con citas, historial de mascotas y mensajes con el veterinario, y modo demo para probarla sin registrarse. El backend (Express y PostgreSQL) está listo para conectarse.', stack: stacks.virtualpet },
      { id: 'hotels', name: 'Estadía', tag: 'React · Redux', desc: 'Reservas de hoteles en 6 ciudades de Latinoamérica: búsqueda y filtros por ciudad y precio, galería, mapa y reseñas, reserva de fechas, "Mis reservas" con calificación y cancelación. Funciona en modo demo, con todo guardado en el navegador.', stack: stacks.hotels },
      { id: 'sinecio', name: 'Movimiento Sinecio Mina', tag: 'Proyecto profesional', desc: 'Sitio web de una organización que defiende los derechos humanos de niños, familias y comunidades negras del Chocó.', stack: stacks.sinecio },
    ],
    more: [
      { id: 'wordwise', name: 'Wordwise', desc: 'Diccionario con significados, sinónimos y antónimos (prueba técnica).', stack: stacks.wordwise },
      { id: 'rickmorty', name: 'Rick and Morty App', desc: 'Explorador de personajes por ubicación con buscador.', stack: stacks.rickmorty },
      { id: 'users', name: 'Registro de usuarios', desc: 'CRUD completo para crear, editar y eliminar usuarios.', stack: stacks.users },
      { id: 'poke', name: 'Poke App', desc: 'Pokédex con rutas protegidas y estado global.', stack: stacks.poke },
    ],
  },
  skills: {
    heading: 'Con qué trabajo',
    groups: { frontend: 'Frontend', backend: 'Backend y datos', cms: 'WordPress y CMS', tools: 'Herramientas y metodología' },
  },
  education: {
    heading: 'Estudios y certificados',
    degreesTitle: 'Educación',
    degrees: [
      { title: 'Ingeniero de Sistemas', org: 'Fundación Universitaria Claretiana', year: '2019 – 2023' },
      { title: 'Desarrollo Web Full Stack', org: 'Academlo', year: '2024' },
    ],
    license: 'Matrícula profesional COPNIA vigente desde 2024, sin antecedentes disciplinarios.',
    certsTitle: 'Certificaciones',
    certs: [
      { title: 'Full Stack Web Development', org: 'Academlo', year: '2024' },
      { title: 'Back-End Development with Node.js', org: 'Academlo', year: '2024' },
      { title: 'Front-End Development with React', org: 'Academlo', year: '2024' },
      { title: 'Foundations in HTML, CSS and JavaScript', org: 'Academlo', year: '2024' },
      { title: 'Bootcamp Desarrollo Web Frontend', org: 'PotenciAfro · Agile Innova', year: '2025' },
      { title: 'Diplomado en Docencia y Didáctica Universitaria (120 h)', org: 'Politécnico Superior de Colombia', year: '2026' },
      { title: 'Diplomado en Pedagogía para Profesionales no Licenciados (120 h)', org: 'Politécnico de Colombia', year: '2026' },
      { title: 'Diplomado en Gestión de Documentos y Archivos (120 h)', org: 'Politécnico Superior de Colombia', year: '2026' },
    ],
  },
  contact: {
    heading: '¿Tienes una vacante o un proyecto?',
    text: 'Busco un puesto como desarrollador Full Stack o Frontend, presencial, híbrido o remoto. Escríbeme y te respondo pronto.',
    email: 'Escríbeme',
    copy: 'Copiar correo',
    copied: '¡Copiado!',
  },
  footer: {
    made: 'Diseñado y desarrollado por Jorge Luis Sánchez Mendoza.',
    top: 'Volver arriba',
  },
}

const en = {
  nav: {
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    education: 'Education',
    contact: 'Contact',
    menu: 'Open menu',
    close: 'Close menu',
    themeToLight: 'Switch to light mode',
    themeToDark: 'Switch to dark mode',
    langGroup: 'Language',
    main: 'Main',
    skip: 'Skip to content',
  },
  hero: {
    status: 'Open to work · Colombia & remote',
    hello: "Hi, I'm",
    role: 'Full Stack Developer',
    title: 'Systems Engineer',
    pitch: 'I build fast, easy-to-use web apps with React and Next.js, and connect them to APIs with Node.js and PostgreSQL. Two-plus years taking interfaces from design to production.',
    cv: 'Download CV',
    contact: "Let's talk",
    photoAlt: 'Photo of Jorge Luis Sánchez Mendoza smiling',
  },
  stats: [
    { value: '2+', label: 'years as a developer' },
    { value: '9', label: 'shipped projects' },
    { value: '8', label: 'certifications' },
    { value: 'COPNIA', label: 'active engineering license' },
  ],
  about: {
    heading: 'Interfaces people get on the first try.',
    paragraphs: [
      "I'm a Systems Engineer from Fundación Universitaria Claretiana and a Full Stack developer trained at Academlo. I was born and work in Quibdó, Colombia, and I've collaborated with teams in Medellín and across the country, hybrid and remote.",
      'At CT+i Ingeniería I spent two and a half years building and maintaining React and Next.js apps: server-side rendering, REST and GraphQL APIs, state management and Vercel deployments. At PotenciAfro I led the frontend of a marketplace with a store, courses and a talent board for the Afro-Colombian community.',
      "I've also trained teachers and students on tech platforms and hold diplomas in university teaching and pedagogy: I can explain technical things to non-technical people, which teams and clients value.",
    ],
    languagesTitle: 'Languages',
    languages: ['Spanish — native', 'English — basic (A2)'],
    softTitle: 'How I work',
    soft: ['Teamwork', 'Problem solving', 'Clear communication', 'Adaptability', 'Continuous learning', 'User training'],
  },
  experience: {
    heading: "Where I've worked",
    items: [
      {
        role: 'Full Stack Developer · Contract',
        company: 'Revocatómetro Latinoamericano',
        period: 'Oct 30, 2026 – present',
        place: 'Remote',
        points: [
          'Production observatory: Next.js 15, React 19, PostgreSQL 16, SSR and 19 REST APIs.',
          'Streaming Excel bulk import (1,279 records, 8 countries); admin panel with 2FA.',
          'Deployed on a VPS with Docker, Traefik and SSL; technical SEO and interactive map.',
        ],
      },
      {
        role: 'Front End Developer · Lead',
        company: 'PotenciAfro',
        period: 'Oct 2024 – Dec 2024',
        place: 'Medellín · Hybrid',
        points: [
          'Led the frontend of the AfroConecta-Tech marketplace: online store, course catalog and talent board.',
          'Built interfaces with HTML, CSS, JavaScript and Bootstrap on CodeIgniter and Laravel; supported features with C#, SQL and Flutter.',
          'Validated forms and ran functional and security tests on the platform and on WordPress.',
          'Built the website for the Sinecio Mina Movement.',
        ],
      },
      {
        role: 'Front End Developer',
        company: 'CT+i Ingeniería S.A.S.',
        period: 'Jun 2022 – Dec 2024',
        place: 'Quibdó · Hybrid',
        points: [
          'Built user interfaces with React JS.',
          'Implemented dynamic routes, server-side rendering (SSR) and static generation (SSG) with Next.js.',
          'Consumed REST and GraphQL APIs and managed state with React Context and Redux.',
          'Integrated external services, deployed on Vercel and applied Git, testing and technical documentation.',
        ],
      },
      {
        role: 'Technology Process Assistant',
        company: 'Universidad Tecnológica del Chocó',
        period: 'Mar 2024 – Sep 2024',
        place: 'Quibdó · Hybrid',
        points: [
          "Trained staff and provided technical support on the platforms that record public schools' academic processes in Chocó.",
          'Supported an ongoing training program built on massive open online courses (MOOC) as second-level support.',
          'Wrote project execution reports.',
        ],
      },
    ],
    otherTitle: 'Other experience',
    other: [
      {
        role: 'Accounts Receivable Auditor',
        company: 'Sinergia Solutions S.A.S.',
        period: 'Aug 2025 – Sep 2025',
        place: 'Quibdó · On-site',
        points: [
          'Collections management, recording and reconciliation of receivables.',
          'Document and administrative control; support for the credit team.',
        ],
      },
    ],
  },
  projects: {
    heading: 'Selected work',
    demo: 'Live site',
    repo: 'Code',
    moreHeading: 'More projects',
    featured: [
      { id: 'revocatometro', name: 'Revocatómetro Latinoamericano', tag: 'Client project', desc: 'Academic observatory on recall elections across 8 countries: 1,279 records with search, filters, charts, an interactive map and a PDF library. Admin panel with two-factor authentication and real-time Excel bulk import.', stack: stacks.revocatometro },
      { id: 'potenciafro', name: 'PotenciAfro Marketplace', tag: 'Client project', desc: 'Marketplace with an online store, courses and a talent board connecting Afro-Colombian professionals with opportunities. Built as a team.', stack: stacks.potenciafro },
      { id: 'finco', name: 'FinCo', tag: 'Next.js · TypeScript', desc: "A fictional bank's landing page that presents its financial products clearly, with global state in Redux Toolkit.", stack: stacks.finco },
      { id: 'virtualpet', name: 'Virtual Pet', tag: 'Next.js · TypeScript', desc: 'Online vet clinic: open slots up front, a client portal with appointments, pet records and vet messaging, and a demo mode to try it without signing up. The backend (Express and PostgreSQL) is ready to plug in.', stack: stacks.virtualpet },
      { id: 'hotels', name: 'Estadía', tag: 'React · Redux', desc: 'Hotel booking across 6 Latin American cities: search and filters by city and price, gallery, map and reviews, date booking, and "My bookings" with ratings and cancellation. Runs in demo mode, with everything stored in the browser.', stack: stacks.hotels },
      { id: 'sinecio', name: 'Sinecio Mina Movement', tag: 'Client project', desc: 'Website for an organization defending the human rights of children, families and Black communities in Chocó.', stack: stacks.sinecio },
    ],
    more: [
      { id: 'wordwise', name: 'Wordwise', desc: 'Dictionary with meanings, synonyms and antonyms (technical test).', stack: stacks.wordwise },
      { id: 'rickmorty', name: 'Rick and Morty App', desc: 'Character explorer by location, with search.', stack: stacks.rickmorty },
      { id: 'users', name: 'User registry', desc: 'Full CRUD to create, edit and delete users.', stack: stacks.users },
      { id: 'poke', name: 'Poke App', desc: 'Pokédex with protected routes and global state.', stack: stacks.poke },
    ],
  },
  skills: {
    heading: 'What I work with',
    groups: { frontend: 'Frontend', backend: 'Backend & data', cms: 'WordPress & CMS', tools: 'Tools & process' },
  },
  education: {
    heading: 'Studies & certificates',
    degreesTitle: 'Education',
    degrees: [
      { title: 'B.Eng. in Systems Engineering', org: 'Fundación Universitaria Claretiana', year: '2019 – 2023' },
      { title: 'Full Stack Web Development', org: 'Academlo', year: '2024' },
    ],
    license: 'Active COPNIA professional engineering license since 2024, no disciplinary records.',
    certsTitle: 'Certifications',
    certs: [
      { title: 'Full Stack Web Development', org: 'Academlo', year: '2024' },
      { title: 'Back-End Development with Node.js', org: 'Academlo', year: '2024' },
      { title: 'Front-End Development with React', org: 'Academlo', year: '2024' },
      { title: 'Foundations in HTML, CSS and JavaScript', org: 'Academlo', year: '2024' },
      { title: 'Frontend Web Development Bootcamp', org: 'PotenciAfro · Agile Innova', year: '2025' },
      { title: 'Diploma in University Teaching and Didactics (120 h)', org: 'Politécnico Superior de Colombia', year: '2026' },
      { title: 'Diploma in Pedagogy for Non-Teaching Professionals (120 h)', org: 'Politécnico de Colombia', year: '2026' },
      { title: 'Diploma in Records and Archives Management (120 h)', org: 'Politécnico Superior de Colombia', year: '2026' },
    ],
  },
  contact: {
    heading: 'Got a role or a project?',
    text: "I'm looking for a Full Stack or Frontend developer position, on-site, hybrid or remote. Drop me a line and I'll get back to you soon.",
    email: 'Email me',
    copy: 'Copy email',
    copied: 'Copied!',
  },
  footer: {
    made: 'Designed and built by Jorge Luis Sánchez Mendoza.',
    top: 'Back to top',
  },
}

// Las cifras de la franja de datos salen de las listas para que nunca queden desactualizadas.
for (const c of [es, en]) {
  c.stats[1].value = String(c.projects.featured.length + c.projects.more.length)
  c.stats[2].value = String(c.education.certs.length)
}

export const content = { es, en }
