"use client";
import Link from "next/link";
import { usePreferences } from "./Preferences";
import ProjectVisual from "./ProjectVisual";
import { spotlight } from "./spotlight";

function ProjectCard({ project, compact, preload }) {
  const { language } = usePreferences();
  const tech = project.stack || project.stackFront || [];

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`project glass glow tilt ${compact ? "project-compact" : ""}`}
      onPointerMove={spotlight}
    >
      <span className="project-media" style={{ background: project.backgroundContainer }}>
        <ProjectVisual
          project={project}
          preload={preload}
          sizes={compact ? "(max-width: 700px) 100vw, 360px" : "(max-width: 700px) 100vw, 560px"}
        />
        {project.badge && <span className="badge">{project.badge[language]}</span>}
      </span>
      <span className="project-info">
        <span className="project-name">{project.name}</span>
        <span className="muted">{project.tagline[language]}</span>
        {!compact && (
          <span className="chips">
            {tech.slice(0, 3).map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </span>
        )}
      </span>
    </Link>
  );
}

export default function ProjectGallery({ projects, compact = false, preloadFirst = false }) {
  return (
    <>
      <div className={compact ? "grid-compact" : "grid-featured"}>
        {projects.map((project, index) => (
          <ProjectCard
            key={project.name}
            project={project}
            compact={compact}
            preload={preloadFirst && index === 0}
          />
        ))}
      </div>
    </>
  );
}
