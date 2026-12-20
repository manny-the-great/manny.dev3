"use client";

import React, { useState, useEffect } from "react";
import { ArrowUpRight, Search } from "lucide-react";

const navLinks = [
  { href: "#projects", label: "Work", id: "projects" },
  { href: "#experience", label: "Experience", id: "experience" },
  { href: "#skills", label: "About", id: "skills" },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isMac, setIsMac] = useState(true);

  useEffect(() => {
    // Detect OS for keyboard shortcut label (⌘K vs Ctrl+K)
    if (typeof window !== "undefined") {
      setIsMac(navigator.userAgent.toLowerCase().includes("mac"));
    }

    // Scroll spy: highlight current visible section
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.35 }
    );

    const sectionIds = ["home", "skills", "experience", "projects", "activity", "contact"];
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    if (href.startsWith("#")) {
      const id = href.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        if ((window as any).lenis) {
          (window as any).lenis.scrollTo(el, { offset: -84 });
        } else {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }
  };

  const navigateTo = (href: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    handleNavClick(href);
  };

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <header className="site-header fixed inset-x-0 top-0 z-[600]">
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#home" onClick={navigateTo("#home")} className="shrink-0 text-sm font-semibold tracking-tight text-white">
          Manny<span className="text-emerald-400">.</span>
        </a>

        <nav aria-label="Main navigation" className="flex items-center gap-3 text-[11px] font-medium sm:gap-6 sm:text-xs">
          {navLinks.map((link) =>
            <a
              key={link.label}
              href={link.href}
              onClick={navigateTo(link.href)}
              className={`transition-colors ${link.id === "experience" ? "nav-experience" : ""} ${
                activeSection === link.id
                  ? "text-white"
                  : "text-zinc-500 hover:text-zinc-200"
              }`}
            >
              {link.label}
            </a>
          )}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            onClick={openCommandPalette}
            className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-white/[0.06] hover:text-white sm:w-auto sm:gap-2 sm:px-3"
            title="Open Command Palette (⌘K / Ctrl+K)"
            aria-label={`Open quick actions (${isMac ? "Command" : "Control"}+K)`}
          >
            <Search size={15} />
            <kbd className="hidden rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 sm:inline">
              {isMac ? "⌘K" : "Ctrl+K"}
            </kbd>
          </button>
          <a href="#contact" onClick={navigateTo("#contact")} className="inline-flex h-8 items-center gap-1 rounded-full bg-white px-3 text-[11px] font-semibold text-black transition-colors hover:bg-emerald-300 sm:px-4 sm:text-xs">
            Let&apos;s talk <ArrowUpRight size={12} />
          </a>
        </div>
      </div>
    </header>
  );
}
