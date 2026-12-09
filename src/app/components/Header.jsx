"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePreferences } from "./Preferences";

const nav = [
  { href: "/", ES: "Inicio", EN: "Home" },
  { href: "/projects", ES: "Proyectos", EN: "Projects" },
  { href: "/audiovisual", ES: "Audiovisual", EN: "Audiovisual" },
];

const isCurrent = (pathname, href) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);

export default function Header() {
  const pathname = usePathname();
  const { language, theme, motion, toggleLanguage, toggleTheme, toggleMotion } = usePreferences();
  const es = language === "ES";

  return (
    <header className="header glass">
      <nav className="nav">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
          >
            {item[language]}
          </Link>
        ))}
      </nav>
      <div className="toggles">
        <button
          type="button"
          onClick={toggleLanguage}
          aria-label={es ? "EN, switch to English" : "ES, cambiar a español"}
        >
          {language === "ES" ? "EN" : "ES"}
        </button>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={es ? "Cambiar tema" : "Toggle theme"}
        >
          {theme === "dark" ? "☀" : "☾"}
        </button>
        <button
          type="button"
          onClick={toggleMotion}
          aria-pressed={motion === "off"}
          aria-label={es ? "Pausar animaciones" : "Pause animations"}
          title={es ? "Pausar animaciones" : "Pause animations"}
        >
          {motion === "on" ? "❚❚" : "▶"}
        </button>
      </div>
    </header>
  );
}
