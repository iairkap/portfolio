"use client";
import { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";

const listeners = new Set();
const memory = {};

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function read(key, fallback) {
  if (memory[key]) {
    return memory[key];
  }
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  memory[key] = value;
  try {
    localStorage.setItem(key, value);
  } catch {
    // Sin storage (modo privado): la preferencia dura hasta recargar
  }
  listeners.forEach((listener) => listener());
}

const usePreference = (key, fallback) =>
  useSyncExternalStore(
    subscribe,
    () => read(key, fallback),
    () => fallback
  );

const PreferencesContext = createContext(null);

export function PreferencesProvider({ children }) {
  const language = usePreference("language", "ES");
  const theme = usePreference("theme", "dark");

  useEffect(() => {
    document.documentElement.lang = language.toLowerCase();
    document.documentElement.dataset.theme = theme;
  }, [language, theme]);

  const toggleLanguage = useCallback(
    () => write("language", language === "ES" ? "EN" : "ES"),
    [language]
  );
  const toggleTheme = useCallback(
    () => write("theme", theme === "dark" ? "light" : "dark"),
    [theme]
  );

  return (
    <PreferencesContext.Provider value={{ language, theme, toggleLanguage, toggleTheme }}>
      {children}
    </PreferencesContext.Provider>
  );
}

export const usePreferences = () => useContext(PreferencesContext);
