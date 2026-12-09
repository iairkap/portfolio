// Texto de cada proyecto como caso de estudio.
// Las cifras salen de los CV (public/CV_Iair_Kaplun.pdf y versiones anteriores);
// lo que no figura en un CV se describe sin métricas.

const section = (ES, EN, textES, textEN) => ({ title: { ES, EN }, text: { ES: textES, EN: textEN } });
const challenge = (es, en) => section("Desafío", "Challenge", es, en);
const approach = (es, en) => section("Enfoque", "Approach", es, en);
const impact = (es, en) => section("Resultado", "Impact", es, en);
const about = (es, en) => section("Sobre el proyecto", "About", es, en);

export const caseStudies = {
  Viseven: {
    stack: ["Vue.js", "React", "GSAP", "React Native", "REST APIs", "WCAG 2.1"],
    sections: [
      challenge(
        "Las marcas farmacéuticas necesitan contenido interactivo (eDetailers, landings y apps) que cumpla las normas de la FDA y la EMA, funcione en cualquier dispositivo y llegue rápido a los CRMs donde lo usan sus equipos.",
        "Pharma brands need interactive content (eDetailers, landing pages and apps) that complies with FDA and EMA rules, works on any device and quickly reaches the CRMs their teams use."
      ),
      approach(
        "Convertí componentes sueltos en una librería reutilizable en Vue.js y React que hoy usan varias marcas, lo que unificó la experiencia y aceleró cada lanzamiento.\n\nDesarrollé interacciones con GSAP con alternativas para navegadores antiguos (~95% de compatibilidad), módulos responsive compatibles con eWizard y apps en React Native para iOS y Android, con contenido offline, deep links y notificaciones push.",
        "I turned scattered components into a reusable Vue.js and React library now used across several brands, which unified the experience and sped up every launch.\n\nI built GSAP interactions with fallbacks for older browsers (~95% compatibility), eWizard-compatible responsive modules and React Native apps for iOS and Android with offline content, deep links and push notifications."
      ),
      impact(
        "Automaticé el empaquetado y el despliegue a CRMs enterprise mediante APIs REST, con autenticación, mapeo y validación de datos: menos trabajo manual y menos errores en cada release.\n\nMejoré la performance y la accesibilidad (code splitting, lazy loading, Core Web Vitals, WCAG 2.1) e instrumenté analítica en más de 100 variantes de campañas para que producto y el equipo médico decidan con datos.",
        "I automated packaging and deployment to enterprise CRMs through REST APIs, with authentication, data mapping and validation: less manual work and fewer release errors.\n\nI improved performance and accessibility (code splitting, lazy loading, Core Web Vitals, WCAG 2.1) and instrumented analytics across 100+ campaign variants so product and medical teams could decide with data."
      ),
    ],
  },
  Innovatio: {
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Framer Motion", "Cardano"],
    sections: [
      challenge(
        "Una plataforma de crowdfunding descentralizado sobre Cardano: había que manejar transacciones concurrentes de forma segura y, al mismo tiempo, que invertir en una campaña se sintiera simple.",
        "A decentralized crowdfunding platform on Cardano: it had to handle concurrent transactions safely while making it feel simple to invest in a campaign."
      ),
      approach(
        "Como líder de frontend, construí la plataforma en Next.js con renderizado SSR e ISR y diseñé un sistema de componentes con Tailwind CSS y shadcn/ui. Sumé animaciones con Framer Motion para guiar al usuario en cada paso.",
        "As frontend lead, I built the platform on Next.js with SSR and ISR and designed a component system with Tailwind CSS and shadcn/ui. I added Framer Motion animations to guide users through each step."
      ),
      impact(
        "El sistema de componentes redujo el CSS un 60%, y las animaciones aumentaron el engagement. Integré Smart DB para gestionar de forma segura más de 150 campañas de inversión.",
        "The component system cut CSS size by 60%, and the animations increased engagement. I integrated Smart DB to securely manage 150+ investment campaigns."
      ),
    ],
  },
  Resilense: {
    stack: ["Next.js", "React", "TypeScript", "Prisma", "NextAuth", "PayPal"],
    sections: [
      challenge(
        "Una plataforma terapéutica para familias, con cursos en video, recursos interactivos y contenido personalizado por suscripción. La experiencia tenía que transmitir calma y confianza.",
        "A therapeutic platform for families with video courses, interactive resources and personalized content by subscription. The experience had to feel calm and trustworthy."
      ),
      approach(
        "Desarrollé el front en Next.js y React, con soporte multilenguaje y paneles para padres y administradores. En el backend modelé usuarios, suscripciones y permisos por rol con Prisma, con autenticación en NextAuth y estado global en Zustand.",
        "I built the front end in Next.js and React, with multilingual support and dashboards for parents and admins. On the backend I modeled users, subscriptions and role permissions with Prisma, with NextAuth authentication and Zustand for global state."
      ),
      section(
        "Integraciones",
        "Integrations",
        "Streaming de video mediante APIs especializadas, pagos de suscripción con PayPal y acceso al contenido según el plan de cada usuario, con datos preparados para analítica.",
        "Video streaming through dedicated APIs, PayPal subscription payments and content access based on each user's plan, with analytics-ready data."
      ),
    ],
  },
  "Real Cover": {
    stack: ["Next.js", "React", "Prisma", "Mercado Pago", "Cloudinary", "Firebase"],
    sections: [
      challenge(
        "Un mayorista de fundas para notebook necesitaba vender online, con catálogo, pedidos y pagos en un solo lugar.",
        "A wholesale notebook-case business needed to sell online, with catalog, orders and payments in one place."
      ),
      approach(
        "Construí el e-commerce completo. En el front, Next.js con vistas de producto dinámicas, animaciones y un diseño responsive pensado para convertir. En el back, gestión de productos y pedidos con Prisma e imágenes en Firebase y Cloudinary.",
        "I built the whole e-commerce site. On the front end, Next.js with dynamic product pages, animations and a responsive layout designed to convert. On the back end, product and order management with Prisma and images on Firebase and Cloudinary."
      ),
      impact(
        "Pagos integrados con Mercado Pago y un sitio en producción que el cliente describe como «una plataforma confiable y eficiente para nuestro negocio mayorista».",
        "Mercado Pago payments and a live site the client describes as \"a reliable and efficient platform for our wholesale business\"."
      ),
    ],
  },
  "Masa Programs App": {
    stack: ["Next.js", "React", "Prisma", "PostgreSQL", "Supabase", "AWS S3"],
    sections: [
      challenge(
        "Coordinar programas con participantes, actividades, empresas y proveedores en una sola plataforma, tanto para quienes participan como para quienes los organizan.",
        "Coordinating programs with participants, activities, companies and suppliers in a single platform, for both attendees and organizers."
      ),
      approach(
        "App en Next.js con listados de programas, galerías, calendarios con mapas y agendas personalizadas. Los participantes se registran, suben documentos, pagan y califican actividades. Los administradores tienen un panel con visualizaciones para decidir operación y marketing.",
        "A Next.js app with program listings, galleries, calendars with maps and personal schedules. Participants sign up, upload documents, pay and rate activities. Admins get a dashboard with charts for operations and marketing decisions."
      ),
      section(
        "Backend",
        "Backend",
        "Modelado con Prisma y PostgreSQL, acceso por roles (participantes, administradores y proveedores), archivos en Supabase Storage y AWS S3, y automatizaciones: emails, resúmenes semanales y pedidos a proveedores. Preparado para integrarse con Salesforce y proveedores de pago.",
        "Modeled with Prisma and PostgreSQL, role-based access (participants, admins and suppliers), files on Supabase Storage and AWS S3, and automations: emails, weekly summaries and supplier orders. Ready to integrate with Salesforce and payment providers."
      ),
    ],
  },
  Argentinatech: {
    stack: ["React", "Next.js", "JWT", "OpenAPI", "AWS S3", "Node.js"],
    sections: [
      challenge(
        "Una plataforma educativa con más de 10.000 usuarios mensuales que necesitaba calcular en tiempo real si cada estudiante cumplía los requisitos para financiar su carrera.",
        "An education platform with 10k+ monthly users that had to calculate in real time whether each student qualified to finance their studies."
      ),
      approach(
        "Integré el front en React y Next.js con APIs REST que seguían las convenciones de ASP.NET Core (controladores, DTOs y documentación OpenAPI/Swagger). Implementé la autenticación de punta a punta: tokens JWT, autorización por roles e interceptores de Axios que renuevan el token.",
        "I integrated the React and Next.js front end with REST APIs following ASP.NET Core conventions (controllers, DTOs and OpenAPI/Swagger docs). I implemented end-to-end authentication: JWT tokens, role-based authorization and Axios interceptors that refresh the token."
      ),
      impact(
        "Los cálculos de elegibilidad responden en unos 200 ms (p95) gracias a optimizar I/O y caché. El almacenamiento en AWS S3 quedó detrás de una interfaz limpia, lista para migrar a Azure Blob.",
        "Eligibility calculations respond in about 200 ms (p95) thanks to I/O and caching optimizations. AWS S3 storage sits behind a clean interface, ready to move to Azure Blob."
      ),
    ],
  },
  Weddinvitation: {
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "i18n"],
    sections: [
      challenge(
        "Un SaaS para que cada pareja arme su invitación de boda y gestione a sus invitados sin ayuda técnica.",
        "A SaaS where couples build their wedding invitation and manage guests without technical help."
      ),
      approach(
        "Construí la plataforma con Next.js, Prisma y PostgreSQL: más de 150 plantillas personalizables, soporte multilenguaje (i18n), confirmación de asistencia y roles para pareja, administrador e invitados.",
        "I built the platform with Next.js, Prisma and PostgreSQL: 150+ customizable templates, multilingual support (i18n), RSVPs and roles for couples, admins and guests."
      ),
      impact(
        "El sistema de invitados maneja más de 500 confirmaciones por evento, y optimizar las consultas a PostgreSQL con Prisma redujo la latencia un 70%.",
        "The guest system handles 500+ RSVPs per event, and optimizing PostgreSQL queries through Prisma cut latency by 70%."
      ),
    ],
  },
  Estatein: {
    sections: [
      about(
        "Sitio para una inmobiliaria, donde fui el desarrollador frontend principal. Hecho en Next.js y Tailwind, con propiedades destacadas, reseñas de clientes, listados con filtros dinámicos, diseño responsive y SEO para ganar visibilidad.",
        "A real estate agency website where I was the lead frontend developer. Built with Next.js and Tailwind, with featured properties, client reviews, listings with dynamic filters, responsive design and SEO for visibility."
      ),
    ],
  },
  BeyondTik: {
    sections: [
      about(
        "Landing bilingüe (inglés y hebreo) para una agencia de desarrollo web, UX/UI y marketing. La hice con Astro y TypeScript para que cargue rápido, con formulario de contacto, y también me encargué del diseño y de los videos promocionales.",
        "A bilingual (English and Hebrew) landing page for a web development, UX/UI and marketing agency. I built it with Astro and TypeScript for speed, with a contact form, and also handled the design and promo videos."
      ),
    ],
  },
  "Talent Tech Hub": {
    sections: [
      about(
        "Proyecto final del bootcamp Soy Henry: una plataforma que conecta startups israelíes con talento latinoamericano. Lideré al equipo: organicé las tareas, coordiné las entregas y cuidé la visión del producto. Hecho con Next.js, Prisma y Vercel.",
        "Final project of the Soy Henry bootcamp: a platform connecting Israeli startups with Latin American talent. I led the team: organized tasks, coordinated deliveries and kept the product vision. Built with Next.js, Prisma and Vercel."
      ),
    ],
  },
  Pokedex: {
    sections: [
      about(
        "Proyecto individual de Soy Henry: una Pokédex con filtros por tipo, orden por ataque o nombre y creación de Pokémon propios. React en el front, Node.js y Express en el backend, y PostgreSQL con Sequelize.",
        "Soy Henry solo project: a Pokédex with filters by type, sorting by attack or name and custom Pokémon creation. React on the front end, Node.js and Express on the backend, and PostgreSQL with Sequelize."
      ),
    ],
  },
};
