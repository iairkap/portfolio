import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Iair Kaplun, Full Stack Developer";

export default function OpenGraphImage() {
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
        <div style={{ fontSize: 100 }}>Iair Kaplun</div>
        <div style={{ fontSize: 52, color: "#83dd9e" }}>Full Stack Developer</div>
      </div>
    ),
    size
  );
}
