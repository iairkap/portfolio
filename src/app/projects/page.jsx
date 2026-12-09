"use client";
import ProjectGallery from "../components/ProjectGallery";
import Reveal from "../components/Reveal";
import { usePreferences } from "../components/Preferences";
import { featuredProjects, otherProjects } from "../data/projects";

export default function Projects() {
  const { language } = usePreferences();
  const es = language === "ES";

  return (
    <main className="page">
      <section className="page-title">
        <h1>{es ? "Proyectos" : "Projects"}</h1>
        <p className="lead">
          {es ? "Tocá cualquiera para ver qué hice." : "Open any of them to see what I did."}
        </p>
      </section>
      <section>
        <ProjectGallery projects={featuredProjects} preloadFirst />
      </section>
      <Reveal>
        <section>
          <h2>{es ? "Otros trabajos" : "Other work"}</h2>
          <ProjectGallery projects={otherProjects} compact />
        </section>
      </Reveal>
    </main>
  );
}
