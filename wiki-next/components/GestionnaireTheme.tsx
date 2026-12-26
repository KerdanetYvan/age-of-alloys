"use client";

import { useEffect } from "react";
import { appliquerTheme } from "@/lib/themeChoisi";

// Keeps the theme in step with the system when the reader chose "auto", and with the other tabs.
export default function GestionnaireTheme() {
  useEffect(() => {
    const systeme = window.matchMedia("(prefers-color-scheme: dark)");
    appliquerTheme();
    systeme.addEventListener("change", appliquerTheme);
    window.addEventListener("storage", appliquerTheme);
    return () => {
      systeme.removeEventListener("change", appliquerTheme);
      window.removeEventListener("storage", appliquerTheme);
    };
  }, []);
  return null;
}
