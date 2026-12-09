import { ImageResponse } from "next/og";
import { projectBySlug, projects } from "../../data/projects";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Caso de estudio de Iair Kaplun";

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export default async function OpenGraphImage({ params }) {
  const project = projectBySlug((await params).slug);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 90,
          background: "linear-gradient(135deg, #050a0e 55%, #1d4a52)",
          color: "#e2e8f0",
        }}
      >
        <div style={{ fontSize: 34, color: "#83dd9e" }}>{project.role}</div>
        <div style={{ fontSize: 96 }}>{project.name}</div>
        <div style={{ fontSize: 40, color: "#94a3b8" }}>{project.tagline.ES}</div>
        <div style={{ fontSize: 30, marginTop: 40 }}>Iair Kaplun · iairkaplun.com.ar</div>
      </div>
    ),
    size
  );
}
