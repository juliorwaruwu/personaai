"use client";

import { useEffect } from "react";
import { useStore } from "@/lib/store";

const THEMES: Record<string, {
  primary: string;
  secondary: string;
  gradient: string;
  gradientLight: string;
}> = {
  purple: {
    primary: "#8b5cf6",
    secondary: "#ec4899",
    gradient: "linear-gradient(120deg, #8b5cf6 0%, #ec4899 100%)",
    gradientLight: "linear-gradient(120deg, rgba(139,92,246,0.15) 0%, rgba(236,72,153,0.15) 100%)",
  },
  pink: {
    primary: "#ec4899",
    secondary: "#f43f5e",
    gradient: "linear-gradient(120deg, #ec4899 0%, #f43f5e 100%)",
    gradientLight: "linear-gradient(120deg, rgba(236,72,153,0.15) 0%, rgba(244,63,94,0.15) 100%)",
  },
  blue: {
    primary: "#3b82f6",
    secondary: "#8b5cf6",
    gradient: "linear-gradient(120deg, #3b82f6 0%, #8b5cf6 100%)",
    gradientLight: "linear-gradient(120deg, rgba(59,130,246,0.15) 0%, rgba(139,92,246,0.15) 100%)",
  },
  green: {
    primary: "#10b981",
    secondary: "#3b82f6",
    gradient: "linear-gradient(120deg, #10b981 0%, #3b82f6 100%)",
    gradientLight: "linear-gradient(120deg, rgba(16,185,129,0.15) 0%, rgba(59,130,246,0.15) 100%)",
  },
};

export default function ThemeApplier() {
  const { settings } = useStore();

  useEffect(() => {
    const theme = THEMES[settings.accentColor] ?? THEMES.purple;
    const root = document.documentElement;

    root.style.setProperty("--brand-purple", theme.primary);
    root.style.setProperty("--brand-pink", theme.secondary);
    root.style.setProperty("--brand-gradient", theme.gradient);
    root.style.setProperty("--brand-gradient-light", theme.gradientLight);

    // Also update the text gradient
    root.style.setProperty("--gradient-text-from", theme.primary);
    root.style.setProperty("--gradient-text-to", theme.secondary);
  }, [settings.accentColor]);

  return null;
}
