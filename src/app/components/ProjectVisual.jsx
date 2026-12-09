"use client";
import Image from "next/image";
import { usePreferences } from "./Preferences";

/** Captura del proyecto, o una portada propia si el trabajo es de una empresa */
export default function ProjectVisual({ project, sizes, preload = false, bare = false }) {
  const { language } = usePreferences();

  if (project.picture) {
    return <Image src={project.picture} alt="" fill sizes={sizes} preload={preload} />;
  }

  const tech = (project.stack || project.stackFront || []).slice(0, 3);
  return (
    <span className="cover" style={{ "--c": project.cover.color }} aria-hidden="true">
      {!bare && (
        <span className="cover-text">
          <span className="cover-sector">{project.cover.sector[language]}</span>
          <span className="cover-name">{project.name}</span>
          <span className="cover-tech">{tech.join(" · ")}</span>
        </span>
      )}
    </span>
  );
}
