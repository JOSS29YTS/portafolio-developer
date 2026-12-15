export const projects = [
  {
    id: 6,
    slug: 'kambio',
    title: 'Kambio — Finanzas Multimoneda',
    description: {
      es: 'App de finanzas personales offline-first y multiplataforma (Web, iOS PWA, Android .apk y Windows .exe) con tasas en tiempo real (BCV, Binance y Euro) y pagos divididos.',
      en: 'Offline-first, cross-platform personal finance app (Web, iOS PWA, Android .apk, and Windows .exe) with real-time exchange rates (BCV, Binance, Euro) and split payments.'
    },
    longDescription: {
      es: 'Kambio es una aplicación completa de finanzas personales diseñada para economías multimoneda como Venezuela (USD, USDT y Bs.). Construida sobre un monorepo TypeScript (Turborepo + pnpm) con arquitectura Offline-First en IndexedDB y sincronización automática con una API en Fastify + Prisma + PostgreSQL (Supabase con RLS). Incluye conversión en vivo entre tasa BCV, Binance P2P y Euro, gestión de cuentas por categoría, pagos mixtos divididos en 2 cuentas, control de deudas y gastos fijos, instaladores nativos generados automáticamente con GitHub Actions para Windows (Tauri v2 / Rust) y Android (Capacitor), además de PWA optimizada para iPhone.',
      en: 'Kambio is a complete personal finance application built for multi-currency economies like Venezuela (USD, USDT, and VES). Built on a TypeScript monorepo (Turborepo + pnpm) with an Offline-First IndexedDB architecture and automatic cloud sync backed by a Fastify + Prisma + PostgreSQL (Supabase with RLS) API. Features live switching between BCV, Binance P2P, and Euro rates, categorized accounts, split payments across two accounts, debt and recurring expense tracking, automated CI/CD native builds via GitHub Actions for Windows (Tauri v2 / Rust) and Android (Capacitor), plus an iOS-ready PWA.'
    },
    tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    techDetails: [
      'React 19',
      'TypeScript',
      'Vite',
      'Fastify',
      'Prisma ORM',
      'PostgreSQL (Supabase + RLS)',
      'IndexedDB (Offline-First)',
      'Tailwind CSS',
      'Tauri v2 (Rust)',
      'Capacitor (Android)',
      'PWA (iOS)',
      'GitHub Actions CI/CD'
    ],
    screenshots: [
      '/projects/kambio-screenshots/01_landing_hero.webp',
      '/projects/kambio-screenshots/02_features.webp',
      '/projects/kambio-screenshots/03_downloads.webp',
      '/projects/kambio-screenshots/04_auth.webp',
      '/projects/kambio-screenshots/05_promo.webp',
    ],
    color: 'cyan',
    demoScreenshots: [
      '/projects/kambio-screenshots/01_landing_hero.webp',
      '/projects/kambio-screenshots/02_features.webp',
      '/projects/kambio-screenshots/03_downloads.webp',
      '/projects/kambio-screenshots/04_auth.webp',
      '/projects/kambio-screenshots/05_promo.webp',
    ],
    demoVideoUrl: '/projects/videos/kambio_demo.mp4',
    demoUrl: 'https://kambio-ve.vercel.app/',
    githubUrl: 'https://github.com/JOSS29YTS/app-gasto',
    status: 'live',
    learnings: {
      es: 'Consolidé arquitectura monorepo con TypeScript y esquemas compartidos (Zod), sincronización bidireccional Offline-First con IndexedDB, seguridad en Supabase mediante Row Level Security (RLS) y respaldos automatizados. Además, implementé empaquetado multiplataforma real con Tauri v2 (Windows .exe de ~2 MB) y Capacitor (Android .apk) compilados automáticamente en GitHub Actions.',
      en: 'Mastered TypeScript monorepo architecture with shared Zod schemas, Offline-First bidirectional sync with IndexedDB, Supabase Row Level Security (RLS) hardening, and automated PostgreSQL backups. Also built real cross-platform packaging with Tauri v2 (~2 MB Windows .exe) and Capacitor (Android .apk) automated via GitHub Actions.'
    },
  },
  {
    id: 3,
    slug: 'vesta-retail-erp',
    title: 'Vesta Retail ERP',
    description: {
      es: 'Plataforma ERP/POS multitienda de alto rendimiento con sincronización bidireccional en tiempo real y arquitectura de base de datos optimizada.',
      en: 'High-performance multi-store ERP/POS platform with real-time bidirectional synchronization and optimized database architecture.'
    },
    longDescription: {
      es: 'Ecosistema empresarial ERP y Punto de Venta (POS) robusto, diseñado a medida para mitigar la complejidad operativa de la administración multitienda. Mediante una arquitectura distribuida impulsada por WebSockets de ultra-baja latencia, el sistema unifica la gestión de stock global, automatiza la facturación concurrente y consolida ventas físicas de múltiples terminales, garantizando la integridad de los datos en entornos de alta concurrencia.',
      en: 'Robust ERP and Point of Sale (POS) business ecosystem, custom-built to mitigate the operational complexity of multi-store management. Through a distributed architecture powered by ultra-low latency WebSockets, the system unifies global stock management, automates concurrent invoicing, and consolidates physical sales from multiple terminals, guaranteeing data integrity in high-concurrency environments.'
    },
    tags: ['React', 'Node.js', 'WebSockets', 'MySQL', 'Tailwind CSS'],
    techDetails: ['React 19', 'Node.js', 'Express', 'Socket.io', 'MySQL', 'Sequelize', 'Tailwind CSS', 'CSS Modules'],
    screenshots: [
      '/projects/portfolio-screenshots/2_dashboard.webp',
      '/projects/portfolio-screenshots/5_sales.webp',
      '/projects/portfolio-screenshots/4_inventory.webp',
      '/projects/portfolio-screenshots/9_profit_loss.webp',
    ],
    color: 'green',
    demoScreenshots: [
      '/projects/portfolio-screenshots/2_dashboard.webp',
      '/projects/portfolio-screenshots/5_sales.webp',
      '/projects/portfolio-screenshots/4_inventory.webp',
      '/projects/portfolio-screenshots/9_profit_loss.webp',
    ],
    demoVideoUrl: '/projects/videos/vesta_demo.mp4',
    demoUrl: 'https://tienda-vv.vercel.app/',
    githubUrl: 'https://github.com/JOSS29YTS/tienda-vv',
    status: 'live',
    demoCredentials: {
      title: {
        es: 'Credenciales de Demostración',
        en: 'Demo Credentials'
      },
      subtitle: {
        es: 'Para probar la plataforma en el despliegue de demostración o entorno local, puedes utilizar el siguiente usuario autogenerado:',
        en: 'To test the platform in the live demo or local environment, you can use the following auto-generated user:'
      },
      profiles: [
        {
          role: {
            es: 'Administrador Global (Dueño)',
            en: 'Global Administrator (Owner)'
          },
          email: 'admin@tiendavv.com',
          permissions: {
            es: 'Acceso completo a todas las sucursales, balances financieros globales, comisiones de todas las tiendas, gestión de inventario global y configuración de tasa cambiaria.',
            en: 'Full access to all branches, global financial statements, sales commissions from all stores, global inventory management, and exchange rate configuration.'
          }
        }
      ]
    },
    learnings: {
      es: 'Dominé el modelado avanzado de bases de datos relacionales en MySQL con Sequelize, la optimización de consultas complejas y la implementación de canales bidireccionales tolerantes a fallos usando Socket.io. Asimismo, perfeccioné la modularización en React 19 para mantener un frontend ágil, rápido y de bajo acoplamiento.',
      en: 'Mastered advanced relational database modeling in MySQL with Sequelize, optimized complex queries, and implemented fault-tolerant bidirectional channels using Socket.io. Additionally, perfected modularization in React 19 to maintain a fast, agile, and loosely coupled frontend.'
    },
  },
  {
    id: 2,
    slug: 'repositorio-academico',
    title: 'Repositorio Académico',
    description: {
      es: 'Sistema digital premium de gestión académica, preservación de proyectos de investigación y automatización con IA.',
      en: 'Premium digital system for academic management, research document preservation, and AI automation.'
    },
    longDescription: {
      es: 'Sistema digital e interactivo premium desarrollado para el Colegio Nuestra Señora de Fátima. Automatiza la preservación y el análisis inteligente de proyectos de investigación científica de 5to año de bachillerato. Cuenta con una arquitectura SPA moderna, autenticación segura por roles (RBAC) para Directores y Docentes, un módulo de auditoría de sistema inmutable, sincronización automática con Google Drive para disaster recovery, visualizador de PDF interactivo en tiempo real y un dashboard analítico con gráficos SVG reactivos nativos.',
      en: 'Premium interactive digital system developed for Nuestra Señora de Fátima School. It automates the preservation and intelligent analysis of scientific research projects for high school seniors. Features a modern SPA architecture, secure Role-Based Access Control (RBAC) for Directors and Teachers, an immutable system audit log module, automatic synchronization with Google Drive for disaster recovery, an interactive real-time PDF viewer, and an analytical dashboard with native reactive SVG charts.'
    },
    tags: ['React', 'Node.js', 'MySQL', 'Gemini AI', 'CSS'],
    techDetails: ['React 19', 'Node.js', 'Express', 'MySQL', 'Google Gemini 2.0 Flash SDK', 'SVG Charts', 'JWT Auth', 'RBAC', 'Drive API', 'CSS Modules'],
    screenshots: [
      '/projects/servicio-screenshots/01_landing_page.webp',
      '/projects/servicio-screenshots/06_dashboard.webp',
      '/projects/servicio-screenshots/07_proyectos.webp',
      '/projects/servicio-screenshots/08_nuevo_proyecto.webp',
      '/projects/servicio-screenshots/09_buscar.webp',
      '/projects/servicio-screenshots/11_usuarios.webp',
      '/projects/servicio-screenshots/12_configuracion.webp',
    ],
    color: 'magenta',
    demoVideoUrl: '/projects/videos/repositorio_demo.mp4',
    demoUrl: 'https://servicio-comunitario-portafolio.vercel.app',
    githubUrl: 'https://github.com/JOSS29YTS/servicio_comunitario_portafolio',
    status: 'live',
    demoCredentials: {
      title: {
        es: 'Usuario Administrador Demo',
        en: 'Demo Administrator User'
      },
      subtitle: {
        es: 'Para probar la plataforma en el despliegue de demostración en vivo, puedes utilizar la siguiente cuenta de acceso por defecto con privilegios de Director:',
        en: 'To test the platform in the live demo deployment, you can use the following default access account with Director privileges:'
      },
      profiles: [
        {
          role: {
            es: 'Director',
            en: 'Director'
          },
          email: 'demo@admin.com',
          emailLabel: 'Usuario:',
          permissions: {
            es: 'Acceso completo a la gestión documental de investigaciones, carga automatizada de PDFs y auditoría inmutable de logs en el sistema.',
            en: 'Full access to research document management, automated PDF uploads, and immutable system audit logs.'
          }
        }
      ]
    },
    learnings: {
      es: 'Profundicé en la integración del SDK de Google Gemini 2.0 Flash para parsing y estructuración automática de documentos complejos (PDFs), optimizando las consultas mediante una base de datos relacional MySQL como caché inteligente. Diseñé un sistema inmutable de logs de auditoría para seguridad escolar, implementé controles de acceso basados en roles (RBAC) rígidos, y creé visualizaciones analíticas con gráficos SVG puros para asegurar una experiencia premium y fluida sin conflictos de dependencias en React 19.',
      en: 'Deepened expertise in integrating the Google Gemini 2.0 Flash SDK for automated parsing and structuring of complex PDF documents, optimizing queries using a MySQL database as an intelligent cache. Designed an immutable audit log system for school security, implemented strict Role-Based Access Control (RBAC), and created analytical visualizations with pure SVG charts to ensure a premium and fluid experience with React 19.'
    },
  },
  {
    id: 4,
    slug: 'phishshield',
    title: 'PhishShield AI',
    description: {
      es: 'Analizador inteligente de URLs contra phishing impulsado por lógica heurística avanzada, concurrencia y múltiples APIs de reputación global.',
      en: 'Intelligent URL phishing analyzer powered by advanced heuristics, concurrency, and multiple global reputation APIs.'
    },
    longDescription: {
      es: 'Desarrollado como proyecto destacado para la materia Ingeniería de Software (Octubre — Noviembre 2025) bajo la temática de ciberseguridad defensiva y detección inteligente de amenazas. PhishShield AI es una plataforma avanzada que combina un backend robusto en Flask, almacenamiento persistente mediante base de datos SQLite normalizada en 4NF para historial completo de análisis, extracción avanzada de características léxicas e integridad SSL, y un motor de clasificación heurístico propio dotado de IA Explicable. Adicionalmente, integra consultas de reputación global de amenazas con VirusTotal y PhishTank, y un scraper multihilo paralelo de alto rendimiento para procesamiento de datasets.',
      en: 'Developed as a flagship project for Software Engineering (October — November 2025) under the theme of defensive cybersecurity and intelligent threat detection. PhishShield AI is an advanced platform combining a robust Flask backend, persistent storage via a SQLite database normalized in 4NF for analysis history, advanced lexical feature extraction and SSL integrity checks, and a custom heuristic classification engine equipped with Explainable AI (XAI). Additionally, it integrates global threat reputation checks with VirusTotal and PhishTank, and a high-performance concurrent multi-threaded scraper for dataset processing.'
    },
    tags: ['Python/Flask', 'SQLite3', 'CSS', 'Tailwind CSS', 'Ciberseguridad'],
    techDetails: ['Python 3.10+', 'Flask', 'SQLite3 (4NF)', 'HTML5 & CSS', 'Tailwind CSS', 'JavaScript', 'VirusTotal API', 'PhishTank API', 'BeautifulSoup4', 'ThreadPoolExecutor', 'AOS (Animations)'],
    screenshots: [
      '/projects/screenshots-phishing/02_home_analyzed_secure.webp',
      '/projects/screenshots-phishing/03_home_analyzed_phishing.webp',
      '/projects/screenshots-phishing/04_stats.webp',
      '/projects/screenshots-phishing/06_api_rest.webp',
    ],
    color: 'yellow',
    demoVideoUrl: '/projects/videos/phishshield_demo.mp4',
    demoUrl: 'https://phishshield-kq6x.onrender.com',
    githubUrl: 'https://github.com/JOSS29YTS/Detector-de-Phishing-en-URL',
    status: 'live',
    demoCredentials: {
      title: {
        es: 'Instrucciones de Uso Local / API',
        en: 'Local Usage / API Instructions'
      },
      subtitle: {
        es: 'Para probar el motor de PhishShield de forma local, puedes clonar el repositorio e interactuar con su API REST integrada. El endpoint principal es:',
        en: 'To test the PhishShield engine locally, you can clone the repository and interact with its integrated REST API. The main endpoint is:'
      },
      profiles: [
        {
          role: {
            es: 'Endpoint de Análisis (POST)',
            en: 'Analysis Endpoint (POST)'
          },
          email: '/analyze',
          emailLabel: {
            es: 'Ruta local:',
            en: 'Local route:'
          },
          password: '{ "url": "https://url-a-analizar.com" }',
          passwordLabel: {
            es: 'Cuerpo (JSON):',
            en: 'Body (JSON):'
          },
          permissions: {
            es: 'Retorna un objeto JSON con las detecciones de VirusTotal y PhishTank, el desglose detallado de las características heurísticas analizadas y una explicación semántica de los factores de riesgo (IA Explicable).',
            en: 'Returns a JSON object with VirusTotal and PhishTank detections, a detailed breakdown of the analyzed heuristic features, and a semantic explanation of risk factors (Explainable AI).'
          }
        }
      ]
    },
    learnings: {
      es: 'Profundicé en la automatización del análisis de amenazas y lógica heurística multi-variable para clasificación de URLs. Diseñé e implementé una base de datos SQLite normalizada en la Cuarta Forma Normal (4NF) para mantener un historial completo de análisis evitando redundancias y mejorando el rendimiento. Desarrollé scrapers concurrentes y bulk analyzers multihilo con ThreadPoolExecutor optimizados para procesamiento paralelo de alto volumen. Asimismo, perfeccioné la modularización y la gestión segura de credenciales (SecOps) aislando llaves API sensibles mediante variables de entorno en producción.',
      en: 'Focused on threat analysis automation and multi-variable heuristic logic for URL classification. Designed and implemented a SQLite database normalized in the Fourth Normal Form (4NF) to maintain analysis history, avoiding redundancy and improving performance. Developed concurrent scrapers and multi-threaded bulk analyzers with ThreadPoolExecutor optimized for high-volume parallel processing. Additionally, polished modularization and secure credential management (SecOps) by isolating sensitive API keys using environment variables in production.'
    },
  },
  {
    id: 1,
    slug: 'dashboard-estadisticas',
    title: 'Dashboard de estadísticas',
    description: {
      es: 'Panel con tarjetas de métricas, modo oscuro/claro y paleta semántica adaptable. Diseñado para visualización de datos en tiempo real.',
      en: 'Panel with metric cards, dark/light theme toggle, and adaptive semantic palette. Designed for real-time data visualization.'
    },
    longDescription: {
      es: 'Este dashboard fue construido con el objetivo de ofrecer una interfaz limpia y funcional para la visualización de datos en tiempo real. Incluye múltiples tarjetas de métricas, gráficos adaptables y un sistema de temas (oscuro/claro) que se ajusta automáticamente según la preferencia del usuario. La paleta de colores semántica permite identificar rápidamente estados positivos, negativos y neutros en los datos.',
      en: 'This dashboard was built with the goal of offering a clean and functional interface for real-time data visualization. Includes multiple metric cards, adaptable charts, and a theme system (dark/light) that automatically adjusts based on user preference. The semantic color palette allows quick identification of positive, negative, and neutral states in the data.'
    },
    tags: ['React', 'CSS'],
    techDetails: ['React 19', 'CSS Modules', 'Recharts', 'Context API'],
    screenshots: [],
    color: 'cyan',
    demoUrl: '/dashboard',
    githubUrl: null,
    status: 'live',
    learnings: {
      es: 'Reforcé conceptos de visualización de datos, manejo de estado global con Context API y diseño de sistemas de temas dinámicos. Aprendí a optimizar renders con React 19.',
      en: 'Reinforced data visualization concepts, global state management with Context API, and dynamic theme system design. Learned to optimize renders using React 19.'
    },
  },
  {
    id: 5,
    slug: 'eduflow',
    title: 'EduFlow',
    description: {
      es: 'Sistema de gestión académica y plataforma web completa para la administración de diplomados y cursos.',
      en: 'Academic management system and comprehensive web platform for diplomas and courses administration.'
    },
    longDescription: {
      es: 'EduFlow es una plataforma web completa de nivel empresarial diseñada para la administración y control total de diplomados, cursos y procesos académicos. Automatiza la gestión de inscripciones, control de asistencia en tiempo real por clases, cronogramas interactivos, pagos, facturación automática en PDF enviada por correo electrónico mediante Celery en segundo plano. Cuenta con un sistema seguro de control de acceso basado en roles (RBAC) para Administradores, Coordinadores, Profesores y Estudiantes.',
      en: 'EduFlow is an enterprise-level comprehensive web platform designed for the complete administration and control of diplomas, courses, and academic processes. It automates enrollment management, real-time class attendance control, interactive schedules, payments, and automatic PDF invoicing sent via email using Celery background tasks. Features a secure Role-Based Access Control (RBAC) system for Administrators, Coordinators, Professors, and Students.'
    },
    tags: ['Python/Django', 'PostgreSQL', 'Tailwind CSS', 'Docker'],
    techDetails: ['Python 3.12', 'Django 5.0', 'PostgreSQL 16', 'Tailwind CSS 3.4', 'Celery', 'Redis', 'Docker'],
    screenshots: [
      '/covers/portada_uneweb.webp',
      '/projects/screenshots-uneweb/dashboard.webp',
      '/projects/screenshots-uneweb/courses.webp',
      '/projects/screenshots-uneweb/course_detail.webp',
      '/projects/screenshots-uneweb/attendance.webp'
    ],
    color: 'yellow',
    demoVideoUrl: '/projects/videos/uneweb_demo.mp4',
    demoUrl: 'https://eduflow-81tz.onrender.com',
    githubUrl: 'https://github.com/JOSS29YTS/eduflow-academic-management',
    status: 'live',
    demoCredentials: {
      title: {
        es: 'Credenciales de Demostración',
        en: 'Demo Credentials'
      },
      subtitle: {
        es: 'Para probar la plataforma en el despliegue de demostración en vivo, puedes utilizar las siguientes cuentas de prueba:',
        en: 'To test the platform in the live demo deployment, you can use the following test accounts:'
      },
      profiles: [
        {
          role: {
            es: 'Profesor',
            en: 'Professor'
          },
          email: 'demo_profesor',
          emailLabel: {
            es: 'Usuario:',
            en: 'Username:'
          },
          password: 'demo1234',
          permissions: {
            es: 'Acceso al panel docente para registrar asistencia, gestionar sesiones de clases y ver el cronograma académico de sus asignaturas.',
            en: 'Access to the professor panel to record attendance, manage class sessions, and view the academic schedule for their courses.'
          }
        },
        {
          role: {
            es: 'Estudiante',
            en: 'Student'
          },
          email: 'demo_estudiante',
          emailLabel: {
            es: 'Usuario:',
            en: 'Username:'
          },
          password: 'demo1234',
          permissions: {
            es: 'Acceso al panel de estudiante para visualizar historial de asistencia por clases, calendario de cursos inscritos y facturas generadas de sus pagos.',
            en: 'Access to the student panel to view class attendance history, schedule of enrolled courses, and invoices generated for their payments.'
          }
        }
      ]
    },
    learnings: {
      es: 'Consolidé mis habilidades en el desarrollo backend de nivel empresarial utilizando Django y Django REST Framework, implementando una arquitectura robusta con PostgreSQL. Perfeccioné la orquestación de tareas en segundo plano en tiempo real con Celery y Redis para procesos asíncronos como la generación automatizada de facturas en PDF (con WeasyPrint) y su posterior envío por correo. Asimismo, dominé la contenedorización con Docker y el uso de HTMX/Alpine.js en el frontend para lograr una interactividad fluida sin la complejidad de un SPA pesado.',
      en: 'Consolidated my skills in enterprise-level backend development using Django and Django REST Framework, implementing a robust architecture with PostgreSQL. Perfected background task orchestration with Celery and Redis for asynchronous processes like automated PDF invoice generation (via WeasyPrint) and email dispatch. Additionally, mastered Docker containerization and HTMX/Alpine.js frontend usage to achieve fluid interactivity without SPA complexity.'
    },
  }
]

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug) || null
}
