"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

const COOKIE_NAME = "active_theme";
const DEFAULT_THEME = "default";

// Solo las variables “de marca” que queremos cambiar con el selector
const THEME_VARS: Record<string, Record<string, string>> = {
  default: {
    "--primary": "222.2 47.4% 11.2%",
    "--primary-foreground": "210 40% 98%",
    "--accent": "210 40% 96.1%",
    "--ring": "222.2 84% 4.9%",

    // Sidebar tokens que usa el bloque (hover/active/textos)
    "--sidebar-primary": "240 5.9% 10%",
    "--sidebar-primary-foreground": "0 0% 98%",
    "--sidebar-accent": "240 4.8% 95.9%",
    "--sidebar-accent-foreground": "240 5.9% 10%",
  },
  blue: {
    "--primary": "217.2 91.2% 59.8%",
    "--primary-foreground": "0 0% 100%",
    "--accent": "217.2 32.6% 17.5%",
    "--ring": "217.2 91.2% 59.8%",

    "--sidebar-primary": "217.2 91.2% 59.8%",
    "--sidebar-primary-foreground": "0 0% 100%",
    "--sidebar-accent": "217.2 32.6% 17.5%",
    "--sidebar-accent-foreground": "210 40% 98%",
  },
  green: {
    "--primary": "142.1 70.6% 45.3%",
    "--primary-foreground": "144.9 80.4% 10%",
    "--accent": "142.1 30% 20%",
    "--ring": "142.1 70.6% 45.3%",

    "--sidebar-primary": "142.1 70.6% 45.3%",
    "--sidebar-primary-foreground": "144.9 80.4% 10%",
    "--sidebar-accent": "142.1 30% 20%",
    "--sidebar-accent-foreground": "210 40% 98%",
  },
  amber: {
    "--primary": "38 92% 50%",
    "--primary-foreground": "24 10% 10%",
    "--accent": "38 40% 20%",
    "--ring": "38 92% 50%",

    "--sidebar-primary": "38 92% 50%",
    "--sidebar-primary-foreground": "24 10% 10%",
    "--sidebar-accent": "38 40% 20%",
    "--sidebar-accent-foreground": "210 40% 98%",
  },
};

// variantes escaladas → mismo mapa + radius
const THEME_VARS_SCALED: Record<string, Record<string, string>> = {
  "default-scaled": { ...THEME_VARS.default },
  "blue-scaled": { ...THEME_VARS.blue },
  "green-scaled": { ...THEME_VARS.green },
  "amber-scaled": { ...THEME_VARS.amber },
};

function setThemeCookie(theme: string) {
  if (typeof window === "undefined") return;
  document.cookie = `${COOKIE_NAME}=${theme}; path=/; max-age=31536000; SameSite=Lax; ${
    window.location.protocol === "https:" ? "Secure;" : ""
  }`;
}

type ThemeContextType = {
  activeTheme: string;
  setActiveTheme: (theme: string) => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ActiveThemeProvider({
  children,
  initialTheme,
}: {
  children: ReactNode;
  initialTheme?: string;
}) {
  const [activeTheme, setActiveTheme] = useState<string>(
    () => initialTheme || DEFAULT_THEME
  );

  useEffect(() => {
    setThemeCookie(activeTheme);

    const el = document.documentElement; // <html>

    // Limpia clases theme-* anteriores (solo para depurar/estilizar si quisieras)
    Array.from(el.classList)
      .filter((c) => c.startsWith("theme-"))
      .forEach((c) => el.classList.remove(c));
    el.classList.add(`theme-${activeTheme}`);

    // Escalado
    if (activeTheme.endsWith("-scaled")) el.classList.add("theme-scaled");
    else el.classList.remove("theme-scaled");

    // 1) Limpia cualquier variable que hubiéramos seteado antes
    const allKeys = new Set<string>();
    Object.values({ ...THEME_VARS, ...THEME_VARS_SCALED }).forEach((group) => {
      Object.keys(group).forEach((k) => allKeys.add(k));
    });
    allKeys.forEach((k) => el.style.removeProperty(k));

    // 2) Aplica variables del tema activo DIRECTO en <html> (inline)
    const vars =
      THEME_VARS[activeTheme] ??
      THEME_VARS_SCALED[activeTheme] ??
      THEME_VARS.default;

    Object.entries(vars).forEach(([k, v]) => {
      el.style.setProperty(k, v);
    });

    // 3) Radius extra si es “-scaled”
    if (activeTheme.endsWith("-scaled")) {
      el.style.setProperty("--radius", "0.75rem");
    } else {
      el.style.removeProperty("--radius"); // vuelve al base
    }
  }, [activeTheme]);

  return (
    <ThemeContext.Provider value={{ activeTheme, setActiveTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeConfig() {
  const ctx = useContext(ThemeContext);
  if (!ctx)
    throw new Error("useThemeConfig must be used within an ActiveThemeProvider");
  return ctx;
}
