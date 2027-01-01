export type Lang = 'es' | 'en';

export type ProjectLayout = 'featured' | 'split' | 'compact' | 'minimal';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  description: string;
  category: string;
  layout: ProjectLayout;
  year: string;
  status: string;
  tags: string[];
  image?: string;
  imageAlt?: string;
  gallery?: string[];
  highlights?: string[];
  url?: string;
  repo?: string;
  en?: {
    imageAlt?: string;
    title?: string;
    description?: string;
    category?: string;
    status?: string;
    highlights?: string[];
  };
}

export interface ExperienceItem {
  period: string;
  role: string;
  summary: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  url?: string;
  en?: {
    title?: string;
    issuer?: string;
  };
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  relation: string;
  quote: string;
  tag: string;
}

/**
 * Archivo central de configuración del portfolio.
 * Edita aquí textos, títulos, botones, redes sociales, experiencia,
 * certificaciones, proyectos, comentarios y tecnologías extra (en español e inglés).
 * Los `tags` de `projects` se fusionan automáticamente con `extraSkills` sin duplicados.
 */
export const portfolioConfig = {
  profile: {
    brand: 'LEHENNA',
    role: 'Full Stack Developer',
    signature: 'Lehenna',
    email: 'alexis@lehenna.com',
    socials: [
      { label: 'github/lehenna', href: 'https://github.com/lehenna' },
      { label: 'linkedin/lehenna1', href: 'https://www.linkedin.com/in/lehenna1/' },
    ],
  },

  // Tecnologías extra (se fusionan con los tags de projects.json)
  extraSkills: [
    'TypeScript',
    'JavaScript',
    'Go',
    'PHP',
    'Astro',
    'React',
    'Next.js',
    'NestJS',
    'Laravel',
    'Node.js',
    'Express',
    'WebSockets',
    'MQTT',
    'PostgreSQL',
    'Redis',
    'Docker',
    'Docker Swarm',
    'Nginx',
    'Tailwind CSS',
  ],

  // Certificaciones y cursos
  certifications: [
    {
      title: 'Scrum esencial',
      issuer: 'LinkedIn',
      year: 'abr. 2025',
      en: {
        title: 'Scrum Essentials',
        issuer: 'LinkedIn',
      },
    },
    {
      title: 'Domina Python: FastAPI',
      issuer: 'LinkedIn',
      year: 'abr. 2025',
      en: {
        title: 'Master Python: FastAPI',
        issuer: 'LinkedIn',
      },
    },
    {
      title: 'Python esencial',
      issuer: 'LinkedIn',
      year: 'abr. 2025',
      en: {
        title: 'Python Essentials',
        issuer: 'LinkedIn',
      },
    },
    {
      title: 'System Administration and IT Infrastructure Services',
      issuer: 'Coursera',
      year: 'jun. 2026',
    },
    {
      title: 'Trees and Graphs: Basics',
      issuer: 'University of Colorado Boulder · Coursera',
      year: 'jun. 2026',
    },
    {
      title: 'Desarrollo de Aplicaciones Mobile Multiplataforma con Nativescript, Angular y Redux',
      issuer: 'Universidad Austral · Coursera',
      year: 'sep. 2026',
      en: {
        title: 'Multiplatform Mobile App Development with NativeScript, Angular & Redux',
        issuer: 'Universidad Austral · Coursera',
      },
    },
  ] as CertificationItem[],

  // Proyectos (layouts disponibles: 'featured' | 'split' | 'compact' | 'minimal')
  projects: [
    {
      id: 'osutourney',
      number: '01',
      title: 'OSUTOURNEY',
      description:
        'Plataforma para automatizar, organizar y gestionar torneos de osu!: reemplaza las múltiples hojas de cálculo por un solo lugar donde convergen inscripciones, screening, mappools, draft, brackets, referee y un portal público por edición.',
      category: 'Plataforma',
      layout: 'featured',
      year: '2026',
      status: 'Producción',
      tags: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Redis', 'Tauri'],
      image: '/osutourney-home.jpg',
      imageAlt: 'Portada de OsuTourney y su portal de torneo con bracket, mappools, partidas y equipos',
      gallery: [
        '/osutourney-home.jpg',
        '/osutourney-portal.jpg',
        '/osutourney-bracket.jpg',
        '/osutourney-mappools.jpg',
        '/osutourney-matches.jpg',
        '/osutourney-teams.jpg',
      ],
      highlights: [
        'Del registro al bracket en minutos: reglas, fechas y seedings en un mismo flujo',
        'Portal público por torneo con brackets, horarios, mappools y estadísticas en vivo',
        'Autoarbitraje en Bancho por IRC y app de escritorio para referees',
        'API, tiempo real y trabajos en segundo plano como procesos separados',
      ],
      en: {
        imageAlt: 'OsuTourney home page and tournament portal with bracket, mappools, matches and teams',
        title: 'OSUTOURNEY',
        description:
          'Platform to automate, organize, and manage osu! tournaments: replaces scattered spreadsheets with a single hub for sign-ups, screening, mappools, draft, brackets, refereeing, and a public portal for every edition.',
        category: 'Platform',
        status: 'Production',
        highlights: [
          'From sign-up to bracket in minutes: rules, dates, and seedings in one flow',
          'Per-tournament public portal with brackets, schedules, mappools, and live stats',
          'Auto-refereeing on Bancho over IRC, plus a desktop app for referees',
          'API, real-time, and background jobs as separate processes',
        ],
      },
      url: 'https://osutourney.com',
      repo: 'https://github.com/osutourney/osutourney',
    },
    {
      id: 'darsena',
      number: '02',
      title: 'DÁRSENA',
      description:
        'Panel autoalojado para desplegar tus apps en Docker Swarm desde releases de GitHub, sobre Tailscale: bases de datos listas para usar y un mapa de lo que está corriendo.',
      category: 'Infraestructura',
      layout: 'compact',
      year: '2026',
      status: 'Open Source',
      tags: ['TypeScript', 'React', 'Node.js', 'SQLite', 'Docker Swarm'],
      image: '/darsena-map.jpg',
      imageAlt: 'Mapa de Dársena con las bases de datos y las apps de un entorno',
      gallery: [
        '/darsena-map.jpg',
        '/darsena-app.jpg',
        '/darsena-resources.jpg',
        '/darsena-site.jpg',
      ],
      highlights: [
        'Un mapa por entorno: qué está corriendo, en qué estado y quién usa qué',
        'PostgreSQL, MySQL, MariaDB, MongoDB, Redis y Blobgate listos para usar',
        'Cada app conectada recibe su usuario de base de datos, su red y su variable de conexión',
        'Inicio de sesión con GitHub, roles, auditoría y varios servidores',
      ],
      en: {
        imageAlt: 'Dársena map with the databases and apps of an environment',
        title: 'DÁRSENA',
        description:
          'Self-hosted panel to deploy your apps on Docker Swarm from GitHub releases, over Tailscale: ready-to-use databases and a map of what is running.',
        category: 'Infrastructure',
        status: 'Open Source',
        highlights: [
          'A map per environment: what runs, its state, and who uses what',
          'PostgreSQL, MySQL, MariaDB, MongoDB, Redis and Blobgate ready to use',
          'Each connected app gets its own database user, network, and connection variable',
          'GitHub sign-in, roles, audit log, and several servers',
        ],
      },
      url: 'https://darsena.lehenna.com/',
      repo: 'https://github.com/lehenna/darsena',
    },
    {
      id: 'bbxlang',
      number: '03',
      title: 'BBXLANG',
      description:
        'Lenguaje de marcado basado en BBCode, con parser, checker, linter, formateador y renderizador HTML seguro. Escrito en Rust y compilado a WebAssembly para usarlo desde JavaScript.',
      category: 'Lenguaje',
      layout: 'split',
      year: '2026',
      status: 'Open Source',
      tags: ['Rust', 'WebAssembly', 'TypeScript', 'React', 'Astro'],
      image: '/bbxlang-playground.jpg',
      imageAlt: 'Playground de bbxlang con el editor y la vista previa de una plantilla',
      gallery: [
        '/bbxlang-playground.jpg',
        '/bbxlang-site.jpg',
        '/bbxlang-docs.jpg',
      ],
      highlights: [
        'Todo BBCode existente ya es un documento válido',
        'Publicado en crates.io y npm, con integraciones para React y Astro',
        'Seguro por defecto: valores escapados y listas de permitidos',
      ],
      en: {
        imageAlt: 'bbxlang playground with the editor and the preview of a template',
        title: 'BBXLANG',
        description:
          'Markup language built on BBCode, with a parser, checker, linter, formatter, and safe HTML renderer. Written in Rust and compiled to WebAssembly for use from JavaScript.',
        category: 'Language',
        status: 'Open Source',
        highlights: [
          'Every existing BBCode post is already a valid document',
          'Published on crates.io and npm, with React and Astro integrations',
          'Safe by default: escaped values and allow-lists',
        ],
      },
      url: 'https://bbxlang.lehenna.com/',
      repo: 'https://github.com/lehenna/bbxlang',
    },
    {
      id: 'blobgate',
      number: '04',
      title: 'BLOBGATE',
      description:
        'Puerta entre tus aplicaciones y tu almacenamiento S3: cada app usa su propio token, solo llega a su espacio y nunca ve las credenciales del bucket. Incluye API REST, panel web y CDN público.',
      category: 'Infraestructura',
      layout: 'compact',
      year: '2026',
      status: 'Open Source',
      tags: ['Go', 'SQLite', 'PostgreSQL', 'React', 'S3', 'Docker'],
      image: '/blobgate-files.jpg',
      imageAlt: 'Panel de Blobgate con los archivos de una aplicación',
      gallery: [
        '/blobgate-files.jpg',
        '/blobgate-site.jpg',
        '/blobgate-users.jpg',
        '/blobgate-cdn.jpg',
      ],
      highlights: [
        'Un solo proceso en Go, con SQLite o tu PostgreSQL; los archivos pasan sin guardarse en el servidor',
        'Compatible con cualquier S3 y con varios buckets a la vez',
      ],
      en: {
        imageAlt: 'Blobgate panel with the files of an application',
        title: 'BLOBGATE',
        description:
          'A gate between your applications and your S3 storage: each app uses its own token, only reaches its own space, and never sees the bucket credentials. Ships with a REST API, web panel, and public CDN.',
        category: 'Infrastructure',
        status: 'Open Source',
        highlights: [
          'A single Go process, with SQLite or your own PostgreSQL; files stream through without being stored on the server',
          'Works with any S3, and several buckets at once',
        ],
      },
      url: 'https://blobgate.lehenna.com/',
      repo: 'https://github.com/lehenna/blobgate',
    },
    {
      id: 'sillar',
      number: '05',
      title: 'SILLAR UI',
      description:
        'Mi biblioteca de componentes para React, Vue y Astro: cada componente se define una sola vez y se ve y se comporta igual en los tres. Es la base de este portfolio.',
      category: 'Dev Kit',
      layout: 'compact',
      year: '2026',
      status: 'Open Source',
      tags: ['TypeScript', 'React', 'Vue', 'Astro', 'CSS'],
      image: '/sillar-showcase.jpg',
      imageAlt: 'Sitio de Sillar UI con su catálogo de componentes y el editor de temas',
      gallery: [
        '/sillar-showcase.jpg',
        '/sillar-charts.jpg',
        '/sillar-data.jpg',
      ],
      highlights: [
        '415 componentes con renderizado en servidor primero',
        'Paquetes @sillarui/* en npm: tokens, estilos, preferencias, i18n y sesiones',
      ],
      en: {
        imageAlt: 'Sillar UI website with its component catalog and theme editor',
        title: 'SILLAR UI',
        description:
          'My component library for React, Vue, and Astro: each component is defined once and looks and behaves the same in all three. This portfolio is built on it.',
        category: 'Dev Kit',
        status: 'Open Source',
        highlights: [
          '415 components, server rendering first',
          '@sillarui/* packages on npm: tokens, styles, preferences, i18n, and sessions',
        ],
      },
      url: 'https://lehenna.github.io/sillarui/',
      repo: 'https://github.com/lehenna/sillarui',
    },
    {
      id: 'portfolio',
      number: '06',
      title: 'PORTFOLIO',
      description:
        'Este sitio: estático, en español e inglés, con tema claro y oscuro y atmósferas que cambian según la temporada. Se lee completo sin JavaScript.',
      category: 'Web',
      layout: 'compact',
      year: '2026',
      status: 'Open Source',
      tags: ['Astro', 'Tailwind CSS', 'TypeScript'],
      image: '/portfolio-home.jpg',
      imageAlt: 'Portada del portfolio de Lehenna',
      highlights: [
        'Componentes de Sillar UI y contenido centralizado en un solo archivo',
      ],
      en: {
        imageAlt: 'Home page of Lehenna\'s portfolio',
        title: 'PORTFOLIO',
        description:
          'This site: static, in Spanish and English, with light and dark themes and atmospheres that change with the season. Fully readable without JavaScript.',
        category: 'Web',
        status: 'Open Source',
        highlights: [
          'Sillar UI components and content centralized in a single file',
        ],
      },
      url: 'https://lehenna.com',
      repo: 'https://github.com/lehenna/portfolio',
    },
    {
      id: 'osu-autohost',
      number: '07',
      title: 'OSU AUTOHOST',
      description:
        'Proyecto open source para crear y administrar salas multijugador de osu! desde una interfaz web: rotación automática de host, comandos de chat con BanchoBot, cola de jugadores y ficha de cada sala con beatmap, estrellas y ajustes. Sin despliegue activo.',
      category: 'Automatización',
      layout: 'compact',
      year: '2025',
      status: 'Open Source',
      tags: ['Next.js', 'React', 'Express', 'Socket.io', 'Prisma', 'TypeScript'],
      image: '/osu-autohost.jpg',
      imageAlt: 'Panel de Osu Autohost con salas de osu!, cola de jugadores y chat de BanchoBot',
      highlights: [
        'Rotación automática de host y comandos de chat dentro de la lobby',
        'Dashboard web con salas, cola de jugadores, chat en vivo y ajustes de la partida',
      ],
      en: {
        imageAlt: 'Osu Autohost panel with osu! rooms, player queue and BanchoBot chat',
        title: 'OSU AUTOHOST',
        description:
          'Open-source project to create and manage osu! multiplayer rooms from a web interface: automatic host rotation, BanchoBot chat commands, a player queue, and a room card with beatmap, stars, and match settings. Kept as code only, with no active deployment.',
        category: 'Automation',
        status: 'Open Source',
        highlights: [
          'Automatic host rotation and in-lobby chat commands',
          'Web dashboard with rooms, player queue, live chat, and match settings',
        ],
      },
      repo: 'https://github.com/lehenna/osu-autohost',
    },
  ] as ProjectItem[],

  // Textos, títulos, botones y contenido por idioma
  content: {
    es: {
      meta: {
        title: 'LEHENNA — Full Stack Developer',
        description:
          'Portfolio de Alexis «Lehenna» González: plataformas web, APIs escalables y soluciones en tiempo real con WebSockets.',
      },
      nav: [
        { label: 'INICIO', href: '#inicio' },
        { label: 'BIOGRAFÍA', href: '#biografia' },
        { label: 'EXPERIENCIA', href: '#experiencia' },
        { label: 'PROYECTOS', href: '#proyectos' },
        { label: 'COMENTARIOS', href: '#comentarios' },
      ],
      ui: {
        mainNav: 'Navegación principal',
        mobileNav: 'Navegación móvil',
        openMenu: 'Abrir menú',
        toggleTheme: 'Cambiar tema claro u oscuro',
        switchLang: 'Switch to English',
      },
      hero: {
        locationBadge: 'MÉXICO',
        roles: ['Full Stack Developer', 'APIs y tiempo real', 'Automatización'],
        pitch:
          'Desarrollo plataformas web, APIs robustas y escalables, y soluciones en tiempo real con WebSockets. Trabajo con JavaScript, TypeScript, PHP y Go.',
        ctaProjects: 'VER PROYECTOS',
        ctaContact: 'CONTACTO',
        imageAlt: 'Ilustración de personaje en el portfolio de LEHENNA',
      },
      bio: {
        code: '01 / BIOGRAFÍA',
        tag: 'PROFILE // MANIFESTO',
        title: 'Código simple, sistemas que aguantan.',
        paragraphs: [
          'Hola, soy Alexis González, aunque la mayoría de mis proyectos los firmo como Lehenna. Soy desarrollador Full Stack de 21 años y egresado de Ingeniería en Sistemas. Empecé a crear mis primeras aplicaciones a los 15 años por pura curiosidad y, desde entonces, he ido ampliando y puliendo mis habilidades.',
          'Me gusta dar lo mejor de mí en cada tarea que asumo, ya sea construyendo interfaces o diseñando la infraestructura de un backend. Siempre busco la mejor solución, pensando en que el trabajo de hoy dé los mejores resultados mañana.',
        ],
        principles: [
          { label: 'ENFOQUE', value: 'Simplicidad sobre complejidad' },
          { label: 'ESPECIALIDAD', value: 'Web Apps, Real-Time & Automatización' },
          { label: 'UBICACIÓN', value: 'Disponible remoto / LATAM' },
        ],
        status: 'STATUS // ABIERTO A PROYECTOS Y COLABORACIONES',
      },
      dossier: {
        code: '02 / EXPERIENCIA & STACK',
        tag: 'RECORD // TECHNICAL PROFILE',
        header: 'EXPERIENCIA & STACK',
        timelineTitle: 'EXPERIENCIA CRONOLÓGICA',
        stackTitle: 'STACK & HERRAMIENTAS',
        certificationsTitle: 'CERTIFICACIONES & CURSOS',
        educationTitle: 'FORMACIÓN',
        ctaTitle: '¿HABLAMOS?',
        ctaYes: '[ SÍ ]',
        ctaNo: '[ NO ]',
        ctaNoMessage: 'Sin problema, sigo por aquí :)',
        experience: [
          {
            period: '2025 – Actualidad',
            role: 'WEBDECERO (FrontEnd → Full Stack)',
            summary:
              'Construcción de interfaces intuitivas, integración con dispositivos biométricos, eventos en tiempo real con WebSockets y MQTT, y desarrollo end-to-end con Laravel, NestJS y React.',
          },
          {
            period: '2023 – 2024',
            role: 'SECTOR ESCOLAR (Aux. Administrativo → Técnico)',
            summary:
              'Automatización de procesos operativos repetitivos, administración y soporte técnico de servidores locales.',
          },
          {
            period: '2021 – 2023',
            role: 'FREELANCE DEVELOPER',
            summary:
              'Desarrollo de aplicaciones web a medida con React y APIs robustas en Express y NestJS para clientes independientes.',
          },
          {
            period: '2020',
            role: 'PRIMEROS PASOS (15 años)',
            summary:
              'Fundamentos de JS/TS, primeras APIs REST y sitios web funcionales para negocios familiares.',
          },
        ] as ExperienceItem[],
        metrics: [
          { value: '21', label: 'AÑOS' },
          { value: '6+', label: 'AÑOS JS/TS' },
          { value: 'ING.', label: 'SISTEMAS' },
        ] as MetricItem[],
        education: ['Ing. en Sistemas (Egresado)', 'Téc. en Administración'],
      },
      projects: {
        code: '03 / PROYECTOS DESTACADOS',
        title: 'Proyectos reales en producción y código abierto',
        allLabel: 'Todos',
        desktopHint: 'HAZ SCROLL O ARRASTRA PARA EXPLORAR →',
        mobileHint: 'DESLIZA → PARA VER MÁS PROYECTOS',
        viewCode: 'VER CÓDIGO ↗',
        viewRepo: 'REPOSITORIO ↗',
        viewProject: 'VER PROYECTO ↗',
        openRepo: '[ ABRIR REPO ↗ ]',
        viewDetails: 'VER DETALLES',
        close: 'Cerrar',
        prevImage: 'Imagen anterior',
        nextImage: 'Siguiente imagen',
        imageLabel: 'Imagen',
        thumbnailLabel: 'Miniatura',
        noImages: 'Aún no hay imágenes para este proyecto.',
        filterLabel: 'Filtrar proyectos',
        highlightsLabel: 'Puntos clave',
        linksLabel: 'Enlaces',
      },
      testimonials: {
        code: '04 / COMENTARIOS',
        title: 'Lo que dicen con quienes he trabajado',
        tag: 'FEEDBACK // VERIFIED NOTES',
        items: [
          {
            id: 't-01',
            author: 'Lorem Ipsum',
            role: 'Dolor sit amet',
            relation: 'Placeholder',
            quote:
              'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
            tag: 'NOTA',
          },
          {
            id: 't-02',
            author: 'Lorem Ipsum',
            role: 'Consectetur adipiscing',
            relation: 'Placeholder',
            quote:
              'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
            tag: 'NOTA',
          },
          {
            id: 't-03',
            author: 'Lorem Ipsum',
            role: 'Sed do eiusmod',
            relation: 'Placeholder',
            quote:
              'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam eaque ipsa quae ab illo inventore veritatis.',
            tag: 'NOTA',
          },
        ] as TestimonialItem[],
      },
      backToTop: 'Volver arriba',
    },
    en: {
      meta: {
        title: 'LEHENNA — Full Stack Developer',
        description:
          'Portfolio of Alexis “Lehenna” González: web platforms, scalable APIs, and real-time solutions with WebSockets.',
      },
      nav: [
        { label: 'HOME', href: '#inicio' },
        { label: 'BIO', href: '#biografia' },
        { label: 'EXPERIENCE', href: '#experiencia' },
        { label: 'PROJECTS', href: '#proyectos' },
        { label: 'NOTES', href: '#comentarios' },
      ],
      ui: {
        mainNav: 'Main navigation',
        mobileNav: 'Mobile navigation',
        openMenu: 'Open menu',
        toggleTheme: 'Toggle light or dark theme',
        switchLang: 'Cambiar a español',
      },
      hero: {
        locationBadge: 'MEXICO',
        roles: ['Full Stack Developer', 'APIs and real time', 'Automation'],
        pitch:
          'I build web platforms, robust and scalable APIs, and real-time solutions with WebSockets. I work with JavaScript, TypeScript, PHP, and Go.',
        ctaProjects: 'VIEW PROJECTS',
        ctaContact: 'CONTACT',
        imageAlt: 'Character illustration in LEHENNA portfolio',
      },
      bio: {
        code: '01 / BIOGRAPHY',
        tag: 'PROFILE // MANIFESTO',
        title: 'Simple code, resilient systems.',
        paragraphs: [
          "Hi, I'm Alexis González, though I sign most of my projects as Lehenna. I'm a 21-year-old Full Stack Developer and Systems Engineering graduate. I started building my first apps at 15 out of pure curiosity, and I've been expanding and sharpening my skills ever since.",
          "I like to give my best in every task I take on, whether I'm building interfaces or designing a backend's infrastructure. I always look for the best solution, making sure today's work delivers the best results tomorrow.",
        ],
        principles: [
          { label: 'MINDSET', value: 'Simplicity over complexity' },
          { label: 'FOCUS', value: 'Web Apps, Real-Time & Automation' },
          { label: 'LOCATION', value: 'Available remote / LATAM' },
        ],
        status: 'STATUS // OPEN TO PROJECTS & COLLABORATIONS',
      },
      dossier: {
        code: '02 / EXPERIENCE & STACK',
        tag: 'RECORD // TECHNICAL PROFILE',
        header: 'EXPERIENCE & STACK',
        timelineTitle: 'CHRONOLOGICAL EXPERIENCE',
        stackTitle: 'STACK & TOOLS',
        certificationsTitle: 'CERTIFICATIONS & COURSES',
        educationTitle: 'EDUCATION',
        ctaTitle: "LET'S TALK?",
        ctaYes: '[ YES ]',
        ctaNo: '[ NO ]',
        ctaNoMessage: 'No worries, still around :)',
        experience: [
          {
            period: '2025 – Present',
            role: 'WEBDECERO (FrontEnd → Full Stack)',
            summary:
              'Building intuitive interfaces, biometric device integration, real-time events with WebSockets and MQTT, and end-to-end development with Laravel, NestJS, and React.',
          },
          {
            period: '2023 – 2024',
            role: 'EDUCATION SECTOR (Admin Assistant → Technical)',
            summary:
              'Automation of repetitive operational workflows, plus local server administration and technical support.',
          },
          {
            period: '2021 – 2023',
            role: 'FREELANCE DEVELOPER',
            summary:
              'Custom React web applications and reliable REST APIs with Express and NestJS for independent clients.',
          },
          {
            period: '2020',
            role: 'FIRST STEPS (Age 15)',
            summary:
              'JavaScript/TypeScript fundamentals, first REST APIs, and functional websites for family businesses.',
          },
        ] as ExperienceItem[],
        metrics: [
          { value: '21', label: 'YEARS OLD' },
          { value: '6+', label: 'YRS JS/TS' },
          { value: 'B.ENG', label: 'SYSTEMS' },
        ] as MetricItem[],
        education: ['Systems Engineering (Graduate)', 'Administration Technician'],
      },
      projects: {
        code: '03 / FEATURED PROJECTS',
        title: 'Real projects in production and open source',
        allLabel: 'All',
        desktopHint: 'SCROLL OR DRAG TO EXPLORE →',
        mobileHint: 'SWIPE → TO EXPLORE MORE PROJECTS',
        viewCode: 'VIEW CODE ↗',
        viewRepo: 'REPOSITORY ↗',
        viewProject: 'VIEW PROJECT ↗',
        openRepo: '[ OPEN REPO ↗ ]',
        viewDetails: 'VIEW DETAILS',
        close: 'Close',
        prevImage: 'Previous image',
        nextImage: 'Next image',
        imageLabel: 'Image',
        thumbnailLabel: 'Thumbnail',
        noImages: 'No images available for this project yet.',
        filterLabel: 'Filter projects',
        highlightsLabel: 'Highlights',
        linksLabel: 'Links',
      },
      testimonials: {
        code: '04 / NOTES',
        title: 'What people I worked with say',
        tag: 'FEEDBACK // VERIFIED NOTES',
        items: [
          {
            id: 't-01',
            author: 'Lorem Ipsum',
            role: 'Dolor sit amet',
            relation: 'Placeholder',
            quote:
              'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
            tag: 'NOTE',
          },
          {
            id: 't-02',
            author: 'Lorem Ipsum',
            role: 'Consectetur adipiscing',
            relation: 'Placeholder',
            quote:
              'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
            tag: 'NOTE',
          },
          {
            id: 't-03',
            author: 'Lorem Ipsum',
            role: 'Sed do eiusmod',
            relation: 'Placeholder',
            quote:
              'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam eaque ipsa quae ab illo inventore veritatis.',
            tag: 'NOTE',
          },
        ] as TestimonialItem[],
      },
      backToTop: 'Back to top',
    },
  },
} as const;
