"use client";
import { useState } from "react";
import ProjectVisual from "./ProjectVisual";
import Link from "next/link";
import { links } from "../data/profile";
import { copy } from "./home/copy";
import { usePreferences } from "./Preferences";

function getSections(project, language) {
  if (project.sections) {
    return project.sections.map((item) => ({
      id: item.title[language],
      text: item.text[language],
      tech: project.stack,
    }));
  }
  const lang = language === "ES" ? "Es" : "En";
  if (!project.frontExplainEn) {
    return [{ id: "about", text: project[`textExplain${lang}`], tech: project.stack }];
  }
  return [
    { id: "Frontend", text: project[`frontExplain${lang}`], tech: project.stackFront },
    { id: "Backend", text: project[`backExplain${lang}`], tech: project.stackBack },
  ];
}

export default function ProjectDetail({ project }) {
  const { language } = usePreferences();
  const [tab, setTab] = useState(0);
  const sections = getSections(project, language);
  const section = sections[tab];
  const t = copy[language];

  return (
    <article className="project-page">
      <Link href="/projects" className="back-link">
        {t.back}
      </Link>
      <div className="detail-media" style={{ background: project.backgroundContainer }}>
        <ProjectVisual project={project} sizes="(max-width: 760px) 100vw, 720px" />
      </div>
      <div className="detail-content">
        <p className="eyebrow">{project.role}</p>
        <h1>{project.name}</h1>
        <p className="lead">{project.tagline[language]}</p>

        {sections.length > 1 && (
          <div className="tabs">
            {sections.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={index === tab}
                onClick={() => setTab(index)}
              >
                {item.id}
              </button>
            ))}
          </div>
        )}
        <p className="detail-text">{section.text}</p>
        <div className="chips">
          {section.tech?.map((item) => (
            <span key={item} className="chip">
              {item}
            </span>
          ))}
        </div>

        {(project.demo || project.github) && (
          <div className="actions">
            {project.demo && (
              <a className="button primary" href={project.demo} target="_blank" rel="noreferrer">
                {language === "ES" ? "Ver sitio" : "Visit site"} ↗
              </a>
            )}
            {project.github && (
              <a className="button" href={project.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            )}
          </div>
        )}
        <div className="actions">
          <a className="button primary" href={`mailto:${links.email}`}>
            {t.talk}
          </a>
        </div>
      </div>
    </article>
  );
}
