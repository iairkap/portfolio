const title = "Proyectos";
const description =
  "Casos de estudio de Iair Kaplun: migración de portales públicos de AGIP a Next.js, librería de componentes para pharma en Viseven, crowdfunding sobre Cardano y más.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/projects" },
  openGraph: { title: `${title} | Iair Kaplun`, description, url: "/projects", type: "website" },
};

export default function ProjectsLayout({ children }) {
  return children;
}
