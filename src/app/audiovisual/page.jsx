"use client";
import { useState } from "react";
import Modal from "../components/Modal";
import { usePreferences } from "../components/Preferences";
import { spotlight } from "../components/spotlight";
import { audiovisualprojects as videos } from "../data/videos";

const clients = {
  highlight: "Highlight Films",
  seekingalpha: "Seeking Alpha",
  puntomov: "Punto Mov",
  siemens: "Siemens",
};

const showreel = videos.find((video) => video.id === 4);
const rest = videos.filter((video) => video !== showreel);

// #t=3 evita que la miniatura sea el primer fotograma negro
const preview = (video) => `${video.videoLink}#t=3`;

export default function Audiovisual() {
  const { language } = usePreferences();
  const es = language === "ES";
  const [client, setClient] = useState(null);
  const [playing, setPlaying] = useState(null);
  const visible = client ? rest.filter((video) => video.company === client) : rest;

  return (
    <main className="page">
      <section className="page-title">
        <h1>Audiovisual</h1>
        <p className="lead">
          {es ? "Spots, motion graphics y documentales." : "Commercials, motion graphics and documentaries."}
        </p>
      </section>

      <video
        className="showreel"
        src={preview(showreel)}
        aria-label={showreel.title}
        controls
        playsInline
        preload="metadata"
      />

      <section>
        <div className="tabs">
          <button type="button" aria-pressed={!client} onClick={() => setClient(null)}>
            {es ? "Todos" : "All"}
          </button>
          {Object.entries(clients).map(([id, name]) => (
            <button key={id} type="button" aria-pressed={client === id} onClick={() => setClient(id)}>
              {name}
            </button>
          ))}
        </div>
        <div className="grid-videos">
          {visible.map((video) => (
            <button
              key={video.id}
              type="button"
              className="video-card glass glow tilt"
              onClick={() => setPlaying(video)}
              onPointerMove={spotlight}
              onPointerEnter={(e) => e.pointerType === "mouse" && e.currentTarget.querySelector("video").play().catch(() => {})}
              onPointerLeave={(e) => e.currentTarget.querySelector("video").pause()}
            >
              <video src={preview(video)} muted playsInline preload="metadata" tabIndex={-1} />
              <span>{video.title.trim()}</span>
            </button>
          ))}
        </div>
      </section>

      {playing && (
        <Modal onClose={() => setPlaying(null)} label={playing.title} className="modal-video">
          <video src={playing.videoLink} controls autoPlay playsInline />
          <div className="detail-content">
            <h2>{playing.title.trim()}</h2>
            <p className="muted">
              {clients[playing.company]} · {playing.keywords.join(" · ")}
            </p>
          </div>
        </Modal>
      )}
    </main>
  );
}
