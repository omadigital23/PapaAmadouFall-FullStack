"use client";

import { useState, useEffect, useCallback } from "react";
import { basePath, resumePath, githubUrl } from "../data/config";
import Arrow from "./Arrow";

function SunIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export default function Header({ fr }: { fr: boolean }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    // Read theme state on mount after hydration
    const current = document.documentElement.getAttribute("data-theme");
    if (current === "dark") {
      requestAnimationFrame(() => setTheme("dark"));
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      localStorage.setItem("theme", next);
      document.documentElement.setAttribute("data-theme", next);
      return next;
    });
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <nav className="nav shell" aria-label={fr ? "Navigation principale" : "Main navigation"}>
        <a className="brand" href="#top" aria-label={fr ? "Papa Amadou Fall, accueil" : "Papa Amadou Fall, home"}>
          PAF<span>.</span>
        </a>

        {/* Desktop nav */}
        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          <a href="#projects" onClick={closeMenu}>{fr ? "Projets" : "Projects"}</a>
          <a href="#system-case" onClick={closeMenu}>{fr ? "Études de cas" : "Case studies"}</a>
          <a href="#experience" onClick={closeMenu}>{fr ? "Parcours" : "Experience"}</a>
          <a href={githubUrl} onClick={closeMenu}>GitHub <Arrow /></a>
          <a className="nav-resume" href={resumePath} download onClick={closeMenu}>
            {fr ? "CV (EN)" : "Resume"} <Arrow />
          </a>
        </div>

        <div className="nav-actions">
          <a className="language" href={`${basePath}/${fr ? "" : "fr/"}`}
            hrefLang={fr ? "en" : "fr"} lang={fr ? "en" : "fr"}
            aria-label={fr ? "English" : "Français"}
            onClick={event => { event.currentTarget.hash = window.location.hash; }}>
            {fr ? "EN" : "FR"}
          </a>
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={fr ? (theme === "light" ? "Thème sombre" : "Thème clair") : `Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? <MoonIcon /> : <SunIcon />}
          </button>

          <button
            className={`menu-toggle ${menuOpen ? "menu-open" : ""}`}
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={fr ? (menuOpen ? "Fermer le menu" : "Ouvrir le menu") : menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {menuOpen && (
          <div
            className="nav-overlay"
            onClick={closeMenu}
            aria-hidden="true"
          />
        )}
      </nav>
    </header>
  );
}
