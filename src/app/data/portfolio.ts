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
  video?: string;
}

export interface Section {
  id: string;
  path: string;
  label: string;
  description: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  items: Tech[];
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
  role: 'Desarrollador Junior',
  focus: 'Web · Android · Multiplataforma',
  photo: 'img/fotoallan.webp',
  cv: 'docs/cv-allan-pongetti.pdf',
  cvFileName: 'CV Allan Pongetti.pdf',
  github: 'https://github.com/Orochisuu',
  bio: [
    'Soy Allan, desarrollador junior apasionado por crear soluciones web y móviles que faciliten la vida a las personas.',
    'Tengo experiencia con HTML, Kotlin, Java, Angular y otras tecnologías modernas. Me encanta aprender y trabajar en equipo.',
  ],
  sheet: [
    { label: 'Nombre', value: 'Allan Pongetti' },
    { label: 'Clase', value: 'Desarrollador Junior' },
    { label: 'Formación', value: 'Ciclo Superior DAM · 2023–2025' },
    { label: 'Especialidad', value: 'Web y apps Android' },
    { label: 'Stack', value: 'Java · Kotlin · Angular · TypeScript' },
  ],
  traits: ['Aprendizaje constante', 'Trabajo en equipo', 'Soluciones útiles'],
};

export const SECTIONS: Section[] = [
  {
    id: 'proyectos',
    path: '/proyectos',
    label: 'Proyectos',
    description: 'Apps y webs que he construido, con demo y código.',
  },
  {
    id: 'sobre-mi',
    path: '/sobre-mi',
    label: 'Sobre mí',
    description: 'Quién soy, cómo trabajo y mi ficha de personaje.',
  },
  {
    id: 'habilidades',
    path: '/habilidades',
    label: 'Habilidades',
    description: 'Lenguajes, frameworks, bases de datos y herramientas.',
  },
  {
    id: 'educacion',
    path: '/educacion',
    label: 'Educación',
    description: 'Mi formación académica, año a año.',
  },
  {
    id: 'contacto',
    path: '/contacto',
    label: 'Contacto',
    description: 'WhatsApp, email, LinkedIn y GitHub. ¡Hablemos!',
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
];

export const SKILLS: SkillGroup[] = [
  {
    id: 'front',
    label: 'Front-end',
    items: [
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Angular', icon: 'angular' },
    ],
  },
  {
    id: 'back',
    label: 'Back-end',
    items: [
      { name: 'Java', icon: 'java' },
      { name: 'Kotlin', icon: 'kotlin' },
      { name: 'Spring', icon: 'spring' },
      { name: 'Sockets', icon: 'socket' },
      { name: 'XML', icon: 'xml' },
    ],
  },
  {
    id: 'db',
    label: 'Bases de datos',
    items: [
      { name: 'Oracle', icon: 'oracle' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'MongoDB', icon: 'mongodb' },
    ],
  },
  {
    id: 'tools',
    label: 'Herramientas',
    items: [
      { name: 'GitHub', icon: 'github' },
      { name: 'Visual Studio', icon: 'visual-studio' },
      { name: 'Android Studio', icon: 'androidstudio' },
      { name: 'Eclipse', icon: 'eclipseide' },
      { name: 'NetBeans', icon: 'apachenetbeanside' },
    ],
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
