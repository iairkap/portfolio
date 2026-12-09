import { caseStudies } from "./caseStudies";
import { proyectFrontBackSplit, proyectosWebs } from "./projectContent";

// Proyecto actual. Solo información de "Iair Leandro Kaplun - Resume.pdf",
// sin capturas ni datos internos.
const agip = {
  name: "AGIP",
  stack: ["Next.js", "TypeScript", "OpenShift", "GitLab CI/CD", "Core Web Vitals", "Vue 2"],
  sections: [
    {
      title: { ES: "Desafío", EN: "Challenge" },
      text: {
        ES: "Los portales públicos de AGIP (Administración Gubernamental de Ingresos Públicos de la Ciudad de Buenos Aires) reciben mucho tráfico y estaban construidos en Vue 2, una versión que ya no tiene soporte. Había que modernizarlos sin dejar de prestar servicio ni un día.",
        EN: "AGIP's public portals (Buenos Aires City's revenue agency) handle heavy traffic and were built on Vue 2, which is no longer supported. They had to be modernized without a single day of downtime.",
      },
    },
    {
      title: { ES: "Enfoque", EN: "Approach" },
      text: {
        ES: "Lidero la migración a Next.js y TypeScript con una estrategia incremental: cada parte se reemplaza y se publica por separado, así el servicio nunca se corta.\n\nAntes de migrar, audito el código heredado para eliminar deuda técnica, estado duplicado y cuellos de botella de renderizado, y fijo líneas base medibles de Core Web Vitals (LCP, INP, CLS), TTFB y presupuesto de JavaScript.",
        EN: "I lead the migration to Next.js and TypeScript with an incremental strategy: each part is replaced and shipped on its own, so the service never goes down.\n\nBefore migrating, I audit the legacy code to remove technical debt, duplicated state and rendering bottlenecks, and set measurable baselines for Core Web Vitals (LCP, INP, CLS), TTFB and JavaScript budget.",
      },
    },
    {
      title: { ES: "Entrega", EN: "Delivery" },
      text: {
        ES: "Mantengo los pipelines de CI/CD en GitLab y los despliegues en contenedores sobre OpenShift, con controles de calidad y benchmarks de performance automáticos en cada release.",
        EN: "I maintain the GitLab CI/CD pipelines and containerized deployments on OpenShift, with automated quality gates and performance benchmarks on every release.",
      },
    },
  ],
};

// Trabajo hecho para empresas: portada propia en lugar de capturas
const covers = {
  AGIP: { color: "#3b82f6", sector: { ES: "GovTech · América Virtual", EN: "GovTech · América Virtual" } },
  Viseven: { color: "#6366f1", sector: { ES: "Pharma · eDetailing", EN: "Pharma · eDetailing" } },
  Argentinatech: { color: "#0ea5e9", sector: { ES: "EdTech", EN: "EdTech" } },
};

// Resumen corto de cada proyecto, en el orden en que se muestran
const meta = {
  AGIP: {
    featured: true,
    badge: { ES: "Actual", EN: "Current" },
    role: "Frontend Developer · América Virtual",
    tagline: {
      ES: "Migración de portales públicos de alto tráfico de Vue 2 a Next.js, sin cortes de servicio.",
      EN: "Migrating high-traffic public portals from Vue 2 to Next.js, with zero downtime.",
    },
  },
  Viseven: {
    featured: true,
    role: "Frontend Developer",
    tagline: {
      ES: "Librería de componentes y contenido médico interactivo para marcas farmacéuticas.",
      EN: "Component library and interactive medical content for pharma brands.",
    },
  },
  Innovatio: {
    featured: true,
    role: "Frontend Lead",
    tagline: {
      ES: "Crowdfunding descentralizado sobre Cardano.",
      EN: "Decentralized crowdfunding on Cardano.",
    },
  },
  Resilense: {
    featured: true,
    role: "Full Stack",
    tagline: {
      ES: "Plataforma terapéutica con suscripciones y cursos en video.",
      EN: "Therapeutic platform with subscriptions and video courses.",
    },
  },
  "Real Cover": {
    featured: true,
    role: "Full Stack",
    tagline: {
      ES: "E-commerce mayorista de fundas, con pagos integrados.",
      EN: "Wholesale e-commerce with integrated payments.",
    },
  },
  "Masa Programs App": {
    role: "Full Stack",
    tagline: {
      ES: "Gestión de programas, participantes y proveedores.",
      EN: "Management of programs, participants and suppliers.",
    },
  },
  Argentinatech: {
    role: "Full Stack",
    tagline: {
      ES: "Plataforma educativa con más de 10.000 usuarios mensuales.",
      EN: "Education platform with 10k+ monthly users.",
    },
  },
  Weddinvitation: {
    role: "Full Stack",
    tagline: {
      ES: "SaaS de bodas con más de 150 plantillas.",
      EN: "Wedding SaaS with 150+ templates.",
    },
  },
  Estatein: {
    role: "Frontend",
    tagline: { ES: "Web para una inmobiliaria.", EN: "Real estate website." },
  },
  BeyondTik: {
    role: "Frontend",
    tagline: { ES: "Landing bilingüe en Astro.", EN: "Bilingual Astro landing page." },
  },
  "Talent Tech Hub": {
    role: "Team lead",
    tagline: { ES: "Proyecto final de Soy Henry.", EN: "Soy Henry final project." },
  },
  Pokedex: {
    role: "Full Stack",
    tagline: { ES: "Proyecto individual de Soy Henry.", EN: "Soy Henry solo project." },
  },
};

const order = Object.keys(meta);

export const projects = [agip, ...proyectFrontBackSplit, ...proyectosWebs]
  .map((project) => {
    const cover = covers[project.name];
    return {
      ...project,
      ...meta[project.name],
      ...caseStudies[project.name],
      ...(cover && { cover, picture: undefined }),
    };
  })
  .sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name));

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);
