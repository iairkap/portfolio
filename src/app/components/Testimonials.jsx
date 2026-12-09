"use client";
import { useState } from "react";
import { contextOf, recommendations } from "../data/recommendations";
import { usePreferences } from "./Preferences";

export default function Testimonials({ start = 0 }) {
  const { language } = usePreferences();
  const [index, setIndex] = useState(start);
  const [expanded, setExpanded] = useState(false);
  const item = recommendations[index];
  const text = language === "ES" ? item.recomendacionEspañol : item.recomendacionIngles;
  const long = text.length > 260;

  const move = (step) => {
    setExpanded(false);
    setIndex((index + step + recommendations.length) % recommendations.length);
  };

  return (
    <figure className="quote">
      <blockquote key={`${index}-${language}`}>
        {long && !expanded ? `${text.slice(0, text.lastIndexOf(" ", 240))}…` : text}
      </blockquote>
      {long && (
        <button type="button" className="link-button" onClick={() => setExpanded(!expanded)}>
          {expanded ? (language === "ES" ? "Ver menos" : "Show less") : language === "ES" ? "Leer completa" : "Read all"}
        </button>
      )}
      <figcaption>
        <span>
          <strong>{item.name}</strong>
          <span className="muted"> · {contextOf(item, language)}</span>
        </span>
        <span className="arrows">
          <button type="button" onClick={() => move(-1)} aria-label={language === "ES" ? "Anterior" : "Previous"}>
            ←
          </button>
          <button type="button" onClick={() => move(1)} aria-label={language === "ES" ? "Siguiente" : "Next"}>
            →
          </button>
        </span>
      </figcaption>
    </figure>
  );
}
