"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";

export type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  mounted: boolean;
  toggleTheme: () => void;
  setTheme: (next: Theme) => void;
}

const STORAGE_KEY = "ma-theme";
const listeners = new Set<() => void>();
let transitionTimer: number | undefined;

function emitChange() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getClientSnapshot(): Theme {
  if (typeof window === "undefined") return "dark";
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "light" || attr === "dark") return attr;
  if (typeof window.matchMedia === "function") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  return "dark";
}

function getServerSnapshot(): Theme {
  return "dark";
}

function subscribeHydrated() {
  return () => {};
}

function getHydratedClientSnapshot(): boolean {
  return true;
}

function getHydratedServerSnapshot(): boolean {
  return false;
}

function applyThemeToDom(theme: Theme, animate = false) {
  const root = document.documentElement;
  if (animate) {
    root.classList.add("theme-transitioning");
    if (transitionTimer !== undefined) {
      window.clearTimeout(transitionTimer);
    }
    transitionTimer = window.setTimeout(() => {
      root.classList.remove("theme-transitioning");
      transitionTimer = undefined;
    }, 280);
  }
  root.setAttribute("data-theme", theme);
  if (theme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
  root.style.colorScheme = theme;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );
  const mounted = useSyncExternalStore(
    subscribeHydrated,
    getHydratedClientSnapshot,
    getHydratedServerSnapshot
  );

  useEffect(() => {
    // Follow system preference changes only when the user has not saved a manual override.
    const hasMatchMedia = typeof window.matchMedia === "function";
    const media = hasMatchMedia
      ? window.matchMedia("(prefers-color-scheme: dark)")
      : null;

    const handleChange = (event: MediaQueryListEvent) => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored === "light" || stored === "dark") return;
      } catch {
        // Ignore storage errors
      }
      const next: Theme = event.matches ? "dark" : "light";
      applyThemeToDom(next, false);
      emitChange();
    };

    // Sync across browser tabs
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      if (event.newValue === "light" || event.newValue === "dark") {
        applyThemeToDom(event.newValue, false);
        emitChange();
      }
    };

    if (media && typeof media.addEventListener === "function") {
      media.addEventListener("change", handleChange);
    }
    window.addEventListener("storage", handleStorage);
    return () => {
      if (media && typeof media.removeEventListener === "function") {
        media.removeEventListener("change", handleChange);
      }
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const setTheme = useCallback((next: Theme) => {
    applyThemeToDom(next, true);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage quota/privacy restrictions
    }
    emitChange();
  }, []);

  const toggleTheme = useCallback(() => {
    const current = getClientSnapshot();
    setTheme(current === "dark" ? "light" : "dark");
  }, [setTheme]);

  return (
    <ThemeContext.Provider value={{ theme, mounted, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return ctx;
}
