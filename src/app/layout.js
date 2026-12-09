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

const title = "Iair Kaplun | Full Stack Developer";
const description =
  "Portfolio de Iair Kaplun: desarrollo web con React, Next.js y Vue, y trabajo audiovisual.";

export const metadata = {
  metadataBase: new URL("https://iairkaplun.com.ar"),
  title,
  description,
  authors: [{ name: "Iair Kaplun" }],
  openGraph: { title, description, url: "/", siteName: "Iair Kaplun", locale: "es_AR", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050a0e",
};

// Aplica el tema guardado antes del primer pintado
const themeScript = `try{document.documentElement.dataset.theme=localStorage.getItem("theme")||"dark"}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="es" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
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
