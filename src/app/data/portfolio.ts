/**
 * Todo el contenido del portfolio vive aquí.
 * Para añadir un proyecto, una tecnología o un estudio basta con editar este archivo.
 */

export interface Tech {
  name: string;
  /** Nombre del SVG en public/img (sin extensión). */
  icon: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  id: string;
  name: string;
  kind: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: Tech[];
  images: ProjectImage[];
  repo?: string;
  live?: string;
  /** La web en vivo se enseña dentro de un móvil (apps pensadas para el teléfono). */
  liveMobile?: boolean;
  video?: string;
}

export interface Section {
  id: string;
  path: string;
  label: string;
  description: string;
  /** Pregunta de la guía de abajo a la derecha. */
  guide: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  items: Tech[];
  /** Otras tecnologías del grupo, mostradas como etiquetas sin icono. */
  extra?: string[];
}

export interface Job {
  /** Año grande de la línea de tiempo. */
  year: string;
  period: string;
  role: string;
  company: string;
  place?: string;
  tasks: string[];
  stack: string[];
}

export interface Study {
  from: string;
  to: string;
  title: string;
  short: string;
  school: string;
  kind: string;
}

export interface ContactLink {
  id: string;
  label: string;
  value: string;
  href: string;
  icon: string;
  copy?: string;
  external?: boolean;
}

export const PROFILE = {
  firstName: 'Allan',
  lastName: 'Pongetti',
  role: 'Desarrollador Backend Java',
  focus: 'Spring Boot · Angular',
  photo: 'img/allan-perfil.webp',
  cv: 'docs/cv-allan-pongetti.pdf',
  cvFileName: 'CV Allan Pongetti.pdf',
  github: 'https://github.com/Orochisuu',
  bio: [
    'Soy Allan, desarrollador backend Java. He trabajado en la migración de aplicaciones legacy del sector público a APIs REST modernas con Java 21, Spring Boot y Oracle.',
    'Aplico arquitecturas en capas, buenas prácticas de seguridad y control de calidad de código, y también me encargo del frontend con Angular. Me adapto rápido, trabajo bien en equipo y siempre busco mejorar.',
  ],
  sheet: [
    { label: 'Nombre', value: 'Allan Pongetti' },
    { label: 'Clase', value: 'Desarrollador Backend Java' },
    { label: 'Experiencia', value: 'Full Stack Junior · Axpe Consulting' },
    { label: 'Formación', value: 'Ciclo Superior DAM · 2023–2025' },
    { label: 'Stack', value: 'Java 21 · Spring Boot · Oracle · Angular' },
    { label: 'Idiomas', value: 'Español y portugués nativos · Inglés intermedio-alto' },
  ],
  traits: ['Trabajo en equipo', 'Adaptabilidad', 'Paciencia', 'Puntualidad'],
};

export const SECTIONS: Section[] = [
  {
    id: 'proyectos',
    path: '/proyectos',
    label: 'Proyectos',
    description: 'Apps y webs que he construido, con demo y código.',
    guide: '¿Qué proyecto quieres ver?',
  },
  {
    id: 'experiencia',
    path: '/experiencia',
    label: 'Experiencia',
    description: 'Dónde he trabajado y qué he hecho en cada sitio.',
    guide: '¿Dónde he trabajado?',
  },
  {
    id: 'sobre-mi',
    path: '/sobre-mi',
    label: 'Sobre mí',
    description: 'Quién soy, cómo trabajo y mi ficha de personaje.',
    guide: '¿Quién es Allan?',
  },
  {
    id: 'habilidades',
    path: '/habilidades',
    label: 'Habilidades',
    description: 'Lenguajes, frameworks, bases de datos y herramientas.',
    guide: '¿Con qué trabajo?',
  },
  {
    id: 'educacion',
    path: '/educacion',
    label: 'Educación',
    description: 'Mi formación académica, año a año.',
    guide: '¿Qué he estudiado?',
  },
  {
    id: 'contacto',
    path: '/contacto',
    label: 'Contacto',
    description: 'WhatsApp, email, LinkedIn y GitHub. ¡Hablemos!',
    guide: '¿Por dónde hablamos?',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'invenwear',
    name: 'Invenwear',
    kind: 'App Android · Cliente-servidor',
    tagline: 'Gestión de inventario para tiendas de ropa pequeñas.',
    description:
      'Aplicación para gestionar tiendas de ropa pequeñas: escaneo de prendas por código de barras, control de acceso y registro de entradas y salidas de ropa y stock. Desarrollo completo con Kotlin y Java, con un servidor de comunicaciones en máquinas virtuales y base de datos Oracle.',
    highlights: [
      'Escaneo de productos mediante código de barras',
      'Login y control de acceso de usuarios',
      'Entradas, salidas y stock por talla y color',
      'Arquitectura cliente → servidor de comunicaciones → BD',
    ],
    stack: [
      { name: 'Kotlin', icon: 'kotlin' },
      { name: 'Java', icon: 'java' },
      { name: 'Oracle', icon: 'oracle' },
      { name: 'Android Studio', icon: 'androidstudio' },
      { name: 'Eclipse', icon: 'eclipseide' },
    ],
    images: [
      {
        src: 'img/inven.webp',
        alt: 'Capturas de Invenwear: pantalla de acceso, listado de prendas y ficha de producto',
        caption: 'Acceso, catálogo y ficha de prenda',
      },
      {
        src: 'img/invenwear-funcionamiento.webp',
        alt: 'Diagrama de funcionamiento: cliente, servidor de comunicaciones y base de datos',
        caption: 'Cómo funciona por dentro',
      },
    ],
    repo: 'https://github.com/Orochisuu/Invenwear',
    video: 'video/parte-1_p6R0kCMR.mp4',
  },
  {
    id: 'cami-ribeiro',
    name: 'Cami Ribeiro',
    kind: 'Web · Angular',
    tagline: 'Web para un salón de estética, en producción.',
    description:
      'Página web del salón de estética Cami Ribeiro, desarrollada con Angular y TypeScript. Varias secciones con navegación por rutas (inicio, servicios, sobre nosotros y contacto) y desplegada en Vercel.',
    highlights: [
      'SPA con Angular Router y componentes standalone',
      'Secciones de servicios, salón y contacto',
      'Desplegada y accesible en Vercel',
    ],
    stack: [
      { name: 'Angular', icon: 'angular' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css' },
    ],
    images: [
      {
        src: 'img/camiribeiro-preview.webp',
        alt: 'Página de inicio de la web de Cami Ribeiro',
        caption: 'Página de inicio',
      },
      {
        src: 'img/logomila.webp',
        alt: 'Logotipo de Cami Ribeiro',
        caption: 'Identidad de la marca',
      },
    ],
    repo: 'https://github.com/Orochisuu/cami-ribeiro',
    live: 'https://cami-ribeiro.vercel.app',
  },
  {
    id: 'sistema',
    name: 'Sistema',
    kind: 'App web (PWA) · Hecha con IA',
    tagline: 'Mi día a día convertido en un RPG: misiones, nutrición, entreno y búsqueda de empleo.',
    description:
      'App personal para llevar las cuentas de mi día a día como si fuera un videojuego: misiones diarias con nivel y experiencia, calorías y macros, agua, entrenos sincronizados con Hevy, temporizador de búsqueda de empleo y una tienda de recompensas. Realizada completamente mediante herramientas de inteligencia artificial (Claude Code), a partir de mis ideas y de usarla cada día.',
    highlights: [
      'Desarrollada al 100 % con herramientas de IA',
      'Foto de un plato → calorías y macros con IA (Gemini)',
      'Escáner de código de barras para registrar alimentos',
      'Entrenos conectados con la API de Hevy',
      'Instalable en el móvil (PWA) y con acceso privado',
    ],
    stack: [
      { name: 'Claude Code', icon: 'sparkles' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'Node.js · Vercel', icon: 'server' },
      { name: 'API Gemini', icon: 'json' },
      { name: 'PWA', icon: 'phone' },
    ],
    images: [
      {
        src: 'img/sistema-app.webp',
        alt: 'Capturas de la app Sistema: estado del jugador con misiones diarias, nutrición del día y entreno en curso',
        caption: 'Estado, comida y entreno',
      },
      {
        src: 'img/sistema-acceso-tienda.webp',
        alt: 'Capturas de la app Sistema: pantalla de acceso con contraseña y tienda de recompensas',
        caption: 'Acceso y tienda de recompensas',
      },
    ],
    live: 'https://sistema-sooty-mu.vercel.app',
    liveMobile: true,
  },
];

export const SKILLS: SkillGroup[] = [
  {
    id: 'back',
    label: 'Back-end',
    items: [
      { name: 'Java 21', icon: 'java' },
      { name: 'Spring Boot', icon: 'spring' },
      { name: 'Hibernate · JPA', icon: 'hibernate' },
      { name: 'Sockets', icon: 'socket' },
    ],
    extra: ['Spring Security', 'JPQL', 'MapStruct', 'ArchUnit', 'Maven multi-módulo', 'Bean Validation', 'Criptografía'],
  },
  {
    id: 'front',
    label: 'Front-end',
    items: [
      { name: 'Angular', icon: 'angular' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css' },
    ],
    extra: ['Swing', 'JavaFX'],
  },
  {
    id: 'db',
    label: 'Bases de datos',
    items: [
      { name: 'Oracle · PL/SQL', icon: 'oracle' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'MongoDB', icon: 'mongodb' },
    ],
    extra: ['PostgreSQL', 'SQLite', 'DBeaver'],
  },
  {
    id: 'web',
    label: 'Servicios web',
    items: [
      { name: 'API REST · JSON', icon: 'json' },
      { name: 'SOAP · XML', icon: 'xml' },
    ],
    extra: ['JAXB', 'JAXP', 'XPath', 'XQuery', 'XSD', 'DTD', 'XSLT', 'RSS'],
  },
  {
    id: 'android',
    label: 'Android',
    items: [
      { name: 'Kotlin', icon: 'kotlin' },
      { name: 'Android', icon: 'android' },
      { name: 'Android Studio', icon: 'androidstudio' },
    ],
  },
  {
    id: 'tools',
    label: 'Herramientas',
    items: [
      { name: 'Git · GitHub', icon: 'github' },
      { name: 'Visual Studio', icon: 'visual-studio' },
      { name: 'Eclipse', icon: 'eclipseide' },
      { name: 'NetBeans', icon: 'apachenetbeanside' },
    ],
    extra: ['Odoo (ERP)', 'UML', 'Modelo Entidad-Relación'],
  },
];

export const JOBS: Job[] = [
  {
    year: '2026',
    period: 'Feb 2026 — Dic 2026',
    role: 'Desarrollador Full Stack Junior',
    company: 'Axpe Consulting',
    place: 'Santander, Cantabria',
    tasks: [
      'Backend con Java 21 y Spring Boot en la modernización de una aplicación: de un sistema antiguo a una API REST actual.',
      'Creación y mantenimiento de servicios y endpoints REST con buenas prácticas de arquitectura y seguridad.',
      'Integración con sistemas y servicios externos mediante REST y SOAP.',
      'Consulta y gestión de la información en bases de datos Oracle.',
      'Interfaces con Angular para el frontend de la aplicación.',
      'Control de versiones y trabajo colaborativo en equipo con Git.',
    ],
    stack: ['Java 21', 'Spring Boot', 'Oracle', 'REST · SOAP', 'Angular', 'Git'],
  },
  {
    year: '2025',
    period: 'Abr 2025 — Jun 2025',
    role: 'Desarrollador Junior',
    company: 'S&M Services',
    tasks: ['Desarrollo en equipo de una aplicación con Spring Boot, Spring Security, JSP y API REST.'],
    stack: ['Spring Boot', 'Spring Security', 'JSP', 'API REST'],
  },
];

export const STUDIES: Study[] = [
  {
    from: '2023',
    to: '2025',
    title: 'Ciclo Formativo de Grado Superior en Desarrollo de Aplicaciones Multiplataforma',
    short: 'DAM',
    school: 'IES Ataúlfo Argenta',
    kind: 'Formación Profesional',
  },
  {
    from: '2021',
    to: '2023',
    title: 'Bachillerato de Ciencias Sociales',
    short: 'Bachillerato',
    school: 'IES Doctor José Zapatero Domínguez',
    kind: 'Bachillerato',
  },
];

export const CONTACTS: ContactLink[] = [
  {
    id: 'email',
    label: 'Email',
    value: 'allanpongetti@gmail.com',
    href: 'mailto:allanpongetti@gmail.com',
    icon: 'gmail',
    copy: 'allanpongetti@gmail.com',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: '+34 678 097 470',
    href: 'https://wa.me/34678097470',
    icon: 'whatsapp',
    copy: '+34678097470',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'allan-pongetti',
    href: 'https://www.linkedin.com/in/allan-pongetti-a42410368',
    icon: 'linkedin',
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'Orochisuu',
    href: 'https://github.com/Orochisuu',
    icon: 'github',
    external: true,
  },
];
