"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowDownRight,
  ArrowUpRight,
  Clock,
  Download,
  MapPin,
} from "lucide-react";

export const HeroProfileCard = () => {
  const [lagosTime, setLagosTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Africa/Lagos",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      const formatted = new Intl.DateTimeFormat("en-US", options).format(
        new Date()
      );
      setLagosTime(formatted);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToProjects = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const projects = document.getElementById("projects");
    if (!projects) return;

    if ((window as any).lenis) {
      (window as any).lenis.scrollTo(projects, { offset: -84 });
    } else {
      projects.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="home" className="hero-section section-shell">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          SOFTWARE ENGINEER <span className="text-zinc-700">/</span> LAGOS,
          NIGERIA
        </p>

        <h1 className="hero-heading max-w-3xl text-5xl font-semibold leading-[0.98] tracking-[-0.06em] text-white sm:text-6xl lg:text-7xl">
          Emmanuel
          <br />
          <span className="text-zinc-500">Johnson.</span>
        </h1>

        <p className="mt-7 max-w-xl text-lg leading-relaxed text-zinc-300 sm:text-xl">
          I build thoughtful web products and resilient blockchain
          infrastructure.
        </p>
        <p className="mt-3 max-w-lg text-sm leading-7 text-zinc-500">
          Software developer at <span className="text-zinc-300">DFW-LLC</span>,
          working across smart contracts, backend systems, and polished user
          experiences.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="button-primary"
            onClick={scrollToProjects}
          >
            Explore my work <ArrowDownRight size={15} />
          </a>
          <a
            href="/Emmanuel-Johnson-CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download="Emmanuel-Johnson-CV.pdf"
            className="button-secondary"
          >
            Resume <Download size={14} />
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.08] pt-5 text-xs text-zinc-500">
          <span className="inline-flex items-center gap-2">
            <MapPin size={13} className="text-emerald-400/80" />
            Lagos, Nigeria
          </span>
          <span className="inline-flex items-center gap-2 font-mono">
            <Clock size={13} className="text-zinc-600" />
            {lagosTime || "Lagos time"}
          </span>
          <a
            href="mailto:emmanuel.johnson.ox@gmail.com"
            className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-emerald-300"
          >
            Say hello <ArrowUpRight size={12} />
          </a>
        </div>
      </div>

      <div className="hero-portrait">
        <div className="hero-portrait-glow" />
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111113]">
          <Image
            src="/main-pfp.jpg"
            alt="Portrait of Emmanuel Johnson"
            fill
            priority
            sizes="(max-width: 1024px) 70vw, 380px"
            className="object-cover object-center transition-transform duration-700 hover:scale-[1.025]"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-5 pb-5 pt-16">
            <p className="text-xs font-medium text-white">Manny The Great</p>
            <p className="mt-1 font-mono text-[10px] tracking-wide text-white/55">
              BLOCKCHAIN · AI ENGINEER · FULL-STACK
            </p>
          </div>
        </div>
        <span className="hero-portrait-index" aria-hidden="true">
          01 / 06
        </span>
      </div>
    </section>
  );
};
