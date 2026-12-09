"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Modal from "../Modal";
import ProjectVisual from "../ProjectVisual";
import Testimonials from "../Testimonials";
import { usePreferences } from "../Preferences";
import { spotlight } from "../spotlight";
import { education, experience, links, stack } from "../../data/profile";
import { featuredProjects, projects } from "../../data/projects";
import { contextOf, recommendations } from "../../data/recommendations";
import { audiovisualprojects } from "../../data/videos";
import { copy } from "./copy";

const useCopy = () => {
  const { language } = usePreferences();
  return { t: copy[language], language };
};

// Cambia de elemento cada `ms`. Se detiene con la pausa global (WCAG 2.2.2),
// mientras el puntero o el foco están sobre la card, o si `active` es falso.
function useRotation(length, ms, active = true) {
  const { motion } = usePreferences();
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const running = active && !held && motion === "on";

  useEffect(() => {
    if (!running) {
      return;
    }
    const id = setInterval(() => setIndex((n) => (n + 1) % length), ms);
    return () => clearInterval(id);
  }, [length, ms, running]);

  const hold = {
    onPointerEnter: () => setHeld(true),
    onPointerLeave: () => setHeld(false),
    onFocus: () => setHeld(true),
    onBlur: () => setHeld(false),
  };
  return [index, hold];
}

const Arrow = () => (
  <span className="card-arrow" aria-hidden="true">
    ↗
  </span>
);

export function AboutCard() {
  const { t } = useCopy();
  return (
    <article className="glass card b-about">
      <div className="orbit" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <p className="card-label">iair kaplun</p>
      <h2 className="about-title shine">
        {t.aboutTitle[0]}
        <br />
        {t.aboutTitle[1]}
      </h2>
      <p className="muted about-text">{t.aboutText}</p>
    </article>
  );
}

function ExperienceModal({ onClose }) {
  const { t, language } = useCopy();
  return (
    <Modal onClose={onClose} label={t.experience}>
      <div className="detail-content">
        <h2>{t.experience}</h2>
        <ol className="timeline">
          {experience.map((job) => (
            <li key={job.company}>
              <p className="muted">{job.period[language]}</p>
              <div>
                <h3>
                  {job.company} <span className="muted">· {job.role}</span>
                </h3>
                <p>{job.summary[language]}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="eyebrow">{t.education}</p>
        <ul className="plain">
          {education.map((item) => (
            <li key={item.place}>
              {item.title[language]} · {item.place}{" "}
              <span className="muted">({item.period[language]})</span>
            </li>
          ))}
        </ul>
        <p className="muted">{t.languages}</p>
      </div>
    </Modal>
  );
}

export function NowCard() {
  const { t } = useCopy();
  const [open, setOpen] = useState(false);
  const current = experience.filter((job) => job.period.EN.includes("Present"));
  return (
    <>
      <button
        type="button"
        className="glass glow card b-now"
        onClick={() => setOpen(true)}
        onPointerMove={spotlight}
      >
        <span className="card-label">{t.now}</span>
        <Arrow />
        <span className="now-list">
          {current.map((job) => (
            <span key={job.company} className="now-item">
              <strong>{job.company}</strong>
              <span className="muted">{job.role}</span>
            </span>
          ))}
        </span>
        <span className="card-foot">{t.fullExperience}</span>
      </button>
      {open && <ExperienceModal onClose={() => setOpen(false)} />}
    </>
  );
}

export function YearsCard() {
  const { t } = useCopy();
  return (
    <article className="glass card stat">
      <strong>5+</strong>
      <span>{t.years}</span>
    </article>
  );
}

export function EnglishCard() {
  const { t } = useCopy();
  return (
    <a
      className="glass glow card stat"
      href={links.english}
      target="_blank"
      rel="noreferrer"
      onPointerMove={spotlight}
    >
      <strong>C2</strong>
      <span>{t.english}</span>
    </a>
  );
}

export function WorkCard() {
  const { t, language } = useCopy();
  const [index, hold] = useRotation(featuredProjects.length, 3500);
  const current = featuredProjects[index];
  return (
    <Link href="/projects" className="glass glow card b-work" onPointerMove={spotlight} {...hold}>
      <span className="slides" aria-hidden="true">
        {featuredProjects.map((project, n) => (
          <span key={project.name} className={`slide ${n === index ? "is-active" : ""}`}>
            <ProjectVisual project={project} sizes="(max-width: 860px) 100vw, 840px" bare />
          </span>
        ))}
      </span>
      <Arrow />
      <span className="work-overlay">
        <span className="card-label">{t.work}</span>
        <span className="work-name" key={current.name}>
          {current.name}
        </span>
        <span className="work-tagline">{current.tagline[language]}</span>
        <span className="card-foot">{t.allProjects(projects.length)} →</span>
      </span>
    </Link>
  );
}

const showreel = audiovisualprojects.find((video) => video.id === 4);

export function AvCard() {
  const { t } = useCopy();
  const play = (e) =>
    e.pointerType === "mouse" &&
    e.currentTarget
      .querySelector("video")
      .play()
      .catch(() => {});
  return (
    <Link
      href="/audiovisual"
      className="glass glow card b-av"
      onPointerMove={spotlight}
      onPointerEnter={play}
      onPointerLeave={(e) => e.currentTarget.querySelector("video").pause()}
    >
      <video
        src={`${showreel.videoLink}#t=3`}
        poster="/montaje.webp"
        muted
        loop
        playsInline
        preload="none"
        tabIndex={-1}
        aria-hidden="true"
      />
      <span className="play" aria-hidden="true">
        ▶
      </span>
      <span className="av-overlay">
        <span className="card-label">{t.av}</span>
        <span>{t.avText}</span>
      </span>
    </Link>
  );
}

export function QuoteCard() {
  const { t, language } = useCopy();
  const [open, setOpen] = useState(false);
  const [index, hold] = useRotation(recommendations.length, 6500, !open);
  const item = recommendations[index];
  const text = language === "ES" ? item.recomendacionEspañol : item.recomendacionIngles;
  const excerpt = text.length > 130 ? `${text.slice(0, text.lastIndexOf(" ", 120))}…` : text;
  return (
    <>
      <button
        type="button"
        className="glass glow card b-quote"
        onClick={() => setOpen(true)}
        onPointerMove={spotlight}
        {...hold}
      >
        <span className="card-label">{t.quotes}</span>
        <Arrow />
        <span className="quote-text" key={`${index}-${language}`}>
          “{excerpt}”
        </span>
        <span className="card-foot">
          <strong>{item.name}</strong> · {contextOf(item, language)}
        </span>
      </button>
      {open && (
        <Modal onClose={() => setOpen(false)} label={t.quotes}>
          <div className="detail-content">
            <p className="eyebrow">{t.quotes}</p>
            <Testimonials start={index} />
          </div>
        </Modal>
      )}
    </>
  );
}

const half = Math.ceil(stack.length / 2);
const rows = [stack.slice(0, half), stack.slice(half)];

export function StackCard() {
  return (
    <article className="glass card b-stack" aria-label={`Stack: ${stack.join(", ")}`}>
      <span className="card-label">Stack</span>
      {rows.map((row, n) => (
        <div key={n} className={`marquee ${n ? "reverse" : ""}`} aria-hidden="true">
          <div>
            {[...row, ...row, ...row, ...row].map((item, i) => (
              <span key={i}>{item}</span>
            ))}
          </div>
        </div>
      ))}
    </article>
  );
}

export function ContactCard() {
  const { t } = useCopy();
  return (
    <article className="glass card b-contact">
      <span className="card-label">{t.contactLabel}</span>
      <h2>{t.contact}</h2>
      <div className="actions">
        <a className="button primary" href={`mailto:${links.email}`}>
          {t.write}
        </a>
        <a className="button" href={links.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </div>
    </article>
  );
}
