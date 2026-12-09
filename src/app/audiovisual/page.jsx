"use client";
import { useState } from "react";
import Image from "next/image";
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

const poster = (video) => `/posters/${video.id}.webp`;

/** Miniatura liviana; el video solo se descarga al pasar el mouse o al abrirlo */
function VideoCard({ video, onOpen, eager }) {
  const { motion } = usePreferences();
  const [preview, setPreview] = useState(false);
  return (
    <button
      type="button"
      className="video-card glass glow tilt"
      onClick={() => onOpen(video)}
      onPointerMove={spotlight}
      onPointerEnter={(e) => e.pointerType === "mouse" && motion === "on" && setPreview(true)}
      onPointerLeave={() => setPreview(false)}
    >
      <Image src={poster(video)} alt="" fill sizes="(max-width: 700px) 100vw, 380px" preload={eager} />
      {preview && (
        <video
          src={`${video.videoLink}#t=3`}
          autoPlay
          muted
          loop
          playsInline
          tabIndex={-1}
          aria-hidden="true"
        />
      )}
      <span>{video.title.trim()}</span>
    </button>
  );
}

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
          {es
            ? "Spots, motion graphics y documentales."
            : "Commercials, motion graphics and documentaries."}
        </p>
      </section>

      <video
        className="showreel"
        src={showreel.videoLink}
        poster={poster(showreel)}
        aria-label={showreel.title}
        controls
        playsInline
        preload="none"
      />

      <section>
        <div className="tabs">
          <button type="button" aria-pressed={!client} onClick={() => setClient(null)}>
            {es ? "Todos" : "All"}
          </button>
          {Object.entries(clients).map(([id, name]) => (
            <button
              key={id}
              type="button"
              aria-pressed={client === id}
              onClick={() => setClient(id)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="grid-videos">
          {visible.map((video, index) => (
            <VideoCard key={video.id} video={video} onOpen={setPlaying} eager={index < 3} />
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
