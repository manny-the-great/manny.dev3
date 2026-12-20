"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Github, Layers, Zap } from "lucide-react";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tags: string[];
  githubUrl: string;
  liveUrl: string;
  status: string;
  year: string;
  architecture: {
    core: string;
    pipeline: string;
    performance: string;
  };
}

const projects: Project[] = [
  {
    id: "cryptoverse",
    title: "CryptoVerse",
    subtitle: "A clearer view of your digital assets",
    description:
      "A crypto tracking and portfolio experience with real-time price feeds, wallet analytics, interactive charts, and multi-asset exchange data.",
    image: "/assets/cryptoverse.jpg",
    tags: ["Next.js", "TypeScript", "Web3.js"],
    githubUrl: "https://github.com/manny-the-great/CryptoVerse",
    liveUrl: "https://crypto-verse-m.vercel.app/",
    status: "LIVE",
    year: "2026",
    architecture: {
      core: "Connects to decentralized RPC nodes with automatic fallback routing to fetch current network state.",
      pipeline: "EVM state parsing → WebSocket price stream → Interactive charts → Client cache.",
      performance: "Real-time multi-asset portfolio valuation with responsive market updates.",
    },
  },
  {
    id: "autochain",
    title: "AutoChain",
    subtitle: "A safer way to move between chains",
    description:
      "An offline-ready wallet safety inspector that validates addresses and helps verify network compatibility before a transfer.",
    image: "/assets/autochain.jpg",
    tags: ["TypeScript", "PWA", "EVM"],
    githubUrl: "https://github.com/manny-the-great/AutoChain",
    liveUrl: "https://auto-blockchain.vercel.app/",
    status: "LIVE PWA",
    year: "2026",
    architecture: {
      core: "Client-side address parsing and checksum validation, designed to work offline.",
      pipeline: "Address input → Checksum validation → Chain compatibility matrix → Offline cache.",
      performance: "Local address validation with no RPC dependency.",
    },
  },
  {
    id: "camaro",
    title: "Camaro Showcase",
    subtitle: "A cinematic automotive experience",
    description:
      "A digital automotive showcase built around expressive scroll interactions and carefully choreographed motion.",
    image: "/assets/camaro.png",
    tags: ["JavaScript", "GSAP", "ScrollTrigger"],
    githubUrl: "https://github.com/manny-the-great/chevrolet",
    liveUrl: "https://github.com/manny-the-great/chevrolet",
    status: "INTERACTIVE",
    year: "2025",
    architecture: {
      core: "A custom GSAP timeline with hardware-accelerated transforms.",
      pipeline: "Scroll input → Transform normalization → Layered rendering.",
      performance: "Motion is composed from transforms to keep interaction fluid.",
    },
  },
];

export const BuiltProjects: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="projects" className="section-shell section-block">
      <div className="section-heading">
        <div>
          <p className="eyebrow">SELECTED WORK <span className="text-zinc-700">/</span> 2025—26</p>
          <h2 className="section-title">Built with intent.</h2>
        </div>
        <span className="hidden font-mono text-[11px] text-zinc-500 sm:block">
          03 PROJECTS
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-2 md:gap-6">
        {projects.map((project, index) => {
          const isExpanded = expandedId === project.id;
          const featured = index === 0;

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: index * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className={`project-card project-reveal group ${featured ? "md:col-span-2 md:grid md:grid-cols-2 md:items-center md:gap-8 md:p-6" : ""}`}
            >
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`project-image ${featured ? "md:aspect-[1.25/1]" : ""}`}
                aria-label={`Visit ${project.title}`}
              >
                <Image
                  src={project.image}
                  alt={`${project.title} project preview`}
                  fill
                  priority={featured}
                  sizes={featured ? "(max-width: 768px) 100vw, 560px" : "(max-width: 768px) 100vw, 560px"}
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.025]"
                />
                <span className="project-image-link">
                  View project <ArrowUpRight size={14} />
                </span>
              </a>

              <div className={`project-copy ${featured ? "md:py-5" : ""}`}>
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-zinc-500">
                  <span>{project.year}</span>
                  <span className="text-zinc-700">/</span>
                  <span className="text-emerald-400/80">{project.status}</span>
                </div>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-[1.7rem]">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-400">{project.subtitle}</p>
                <p className="mt-4 max-w-xl text-sm leading-6 text-zinc-500">
                  {project.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5" aria-label="Technologies">
                  {project.tags.map((tag) => (
                    <li key={tag} className="text-[11px] text-zinc-400">
                      <span className="mr-1.5 text-emerald-400/70">/</span>{tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-4">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-white transition-colors hover:text-emerald-300"
                  >
                    Live project <ArrowUpRight size={13} />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-zinc-500 transition-colors hover:text-white"
                  >
                    <Github size={13} /> Source
                  </a>
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={`${project.id}-architecture`}
                    onClick={() => setExpandedId(isExpanded ? null : project.id)}
                    className="ml-auto inline-flex items-center gap-1.5 text-xs text-zinc-500 transition-colors hover:text-white"
                  >
                    <Layers size={13} />
                    Details
                    <ChevronDown size={13} className={`transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                  </button>
                </div>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={`${project.id}-architecture`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-3 border-t border-white/[0.08] pt-4 text-xs leading-5 text-zinc-400 sm:grid-cols-2">
                        <div>
                          <p className="mb-1 font-mono text-[9px] tracking-[0.14em] text-zinc-600">APPROACH</p>
                          <p>{project.architecture.core}</p>
                        </div>
                        <div>
                          <p className="mb-1 font-mono text-[9px] tracking-[0.14em] text-zinc-600">FLOW</p>
                          <p>{project.architecture.pipeline}</p>
                        </div>
                        <p className="inline-flex items-start gap-1.5 sm:col-span-2">
                          <Zap size={12} className="mt-0.5 shrink-0 text-emerald-400/80" />
                          {project.architecture.performance}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};
