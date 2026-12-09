"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePreferences } from "./Preferences";

const nav = [
  { href: "/", ES: "Inicio", EN: "Home" },
  { href: "/projects", ES: "Proyectos", EN: "Projects" },
  { href: "/audiovisual", ES: "Audiovisual", EN: "Audiovisual" },
];

export default function Header() {
  const pathname = usePathname();
  const { language, theme, toggleLanguage, toggleTheme } = usePreferences();

  return (
    <header className="header glass">
      <nav className="nav">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={pathname === item.href ? "page" : undefined}
          >
            {item[language]}
          </Link>
        ))}
      </nav>
      <div className="toggles">
        <button
          type="button"
          onClick={toggleLanguage}
          aria-label={language === "ES" ? "Switch to English" : "Cambiar a español"}
        >
          {language === "ES" ? "EN" : "ES"}
        </button>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={language === "ES" ? "Cambiar tema" : "Toggle theme"}
        >
          {theme === "dark" ? "☀" : "☾"}
        </button>
      </div>
    </header>
  );
}
