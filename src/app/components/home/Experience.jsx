"use client";
import { usePreferences } from "../Preferences";
import { education, experience } from "../../data/profile";
import { copy } from "./copy";

export default function Experience() {
  const { language } = usePreferences();
  const t = copy[language];

  return (
    <section id="experience" className="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">{t.experience}</h2>
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.company}>
            <p className="muted">{job.period[language]}</p>
            <div>
              <h3>
                {job.company} <span className="muted">· {job.role}</span>
              </h3>
              <p>{job.summary[language]}</p>
              <p className="metric">{job.metric[language]}</p>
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
    </section>
  );
}
