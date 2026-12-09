const title = "Audiovisual";
const description =
  "Trabajo audiovisual de Iair Kaplun: spots, motion graphics y documentales para Seeking Alpha, Siemens, Highlight Films y Punto Mov.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/audiovisual" },
  openGraph: { title: `${title} | Iair Kaplun`, description, url: "/audiovisual", type: "website" },
};

export default function AudiovisualLayout({ children }) {
  return children;
}
