import { notFound } from "next/navigation";
import ProjectDetail from "../../components/ProjectDetail";
import { projectBySlug, projects } from "../../data/projects";

export const dynamicParams = false;

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const project = projectBySlug((await params).slug);
  if (!project) {
    return {};
  }
  const description = `${project.tagline.ES} ${project.role}.`;
  const url = `/projects/${project.slug}`;
  return {
    title: { absolute: `${project.name} | Iair Kaplun` },
    description,
    alternates: { canonical: url },
    openGraph: { title: `${project.name} | Iair Kaplun`, description, url, type: "article" },
  };
}

export default async function ProjectPage({ params }) {
  const project = projectBySlug((await params).slug);
  if (!project) {
    notFound();
  }
  return (
    <main className="page">
      <ProjectDetail project={project} />
    </main>
  );
}
