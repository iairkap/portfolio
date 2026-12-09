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

// Sin preferencia guardada, respeta "reducir movimiento" del sistema
const systemMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "off"
    : "on";

const PreferencesContext = createContext(null);

export function PreferencesProvider({ children }) {
  const language = usePreference("language", "ES");
  const theme = usePreference("theme", "dark");
  const motion = usePreference("motion", systemMotion());

  useEffect(() => {
    document.documentElement.lang = language.toLowerCase();
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.motion = motion;
  }, [language, theme, motion]);

  const toggleLanguage = useCallback(
    () => write("language", language === "ES" ? "EN" : "ES"),
    [language]
  );
  const toggleTheme = useCallback(
    () => write("theme", theme === "dark" ? "light" : "dark"),
    [theme]
  );

  const toggleMotion = useCallback(() => write("motion", motion === "on" ? "off" : "on"), [motion]);

  return (
    <PreferencesContext.Provider
      value={{ language, theme, motion, toggleLanguage, toggleTheme, toggleMotion }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export const usePreferences = () => useContext(PreferencesContext);
