"use client";
import { useState } from "react";
import { usePreferences } from "./Preferences";
import ProjectDetail from "./ProjectDetail";
import ProjectVisual from "./ProjectVisual";
import { spotlight } from "./spotlight";

function ProjectCard({ project, onOpen, compact, preload }) {
  const { language } = usePreferences();
  const tech = project.stack || project.stackFront || [];

  return (
    <button
      type="button"
      className={`project glass glow tilt ${compact ? "project-compact" : ""}`}
      onClick={() => onOpen(project)}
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
    </button>
  );
}

export default function ProjectGallery({ projects, compact = false, preloadFirst = false }) {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <div className={compact ? "grid-compact" : "grid-featured"}>
        {projects.map((project, index) => (
          <ProjectCard
            key={project.name}
            project={project}
            compact={compact}
            preload={preloadFirst && index === 0}
            onOpen={setSelected}
          />
        ))}
      </div>
      {selected && <ProjectDetail project={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
