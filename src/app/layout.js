import "./globals.css";
import { Inter, Montserrat } from "next/font/google";
import Header from "./components/Header";
import { PreferencesProvider } from "./components/Preferences";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
  variable: "--font-montserrat",
});

import { links, stack } from "./data/profile";

const site = "https://iairkaplun.com.ar";
const title = "Iair Kaplun | Frontend & Full Stack Developer";
const description =
  "Iair Kaplun, desarrollador Frontend y Full Stack en Buenos Aires. React, Next.js, Vue y TypeScript para GovTech, pharma, fintech y e-commerce.";

export const metadata = {
  metadataBase: new URL(site),
  title: { default: title, template: "%s | Iair Kaplun" },
  description,
  authors: [{ name: "Iair Kaplun", url: site }],
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "Iair Kaplun", locale: "es_AR", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

// Datos estructurados para que los buscadores identifiquen a la persona
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Iair Kaplun",
  url: site,
  jobTitle: "Frontend & Full Stack Developer",
  worksFor: { "@type": "Organization", name: "América Virtual" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad del Cine" },
  address: { "@type": "PostalAddress", addressLocality: "Buenos Aires", addressCountry: "AR" },
  sameAs: [links.github, links.linkedin],
  knowsAbout: stack,
};
const personJson = JSON.stringify(person).replace(/</g, "\\u003c");

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050a0e",
};

// Aplica el tema guardado antes del primer pintado
const themeScript = `try{var d=document.documentElement;d.lang=(localStorage.getItem("language")||"ES").toLowerCase();d.dataset.theme=localStorage.getItem("theme")||"dark";d.dataset.motion=localStorage.getItem("motion")||(matchMedia("(prefers-reduced-motion: reduce)").matches?"off":"on")}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="es" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJson }} />
      </head>
      <body className={`${inter.variable} ${montserrat.variable}`}>
        <div className="aurora" aria-hidden="true" />
        <PreferencesProvider>
          <Header />
          {children}
        </PreferencesProvider>
      </body>
    </html>
  );
}
