"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Briefcase } from "lucide-react";

interface ExperienceItem {
  id: string;
  company: string;
  companyUrl?: string;
  role: string;
  period: string;
  status: "Active" | "Done";
  logoUrl?: string;
  logoFallback?: string;
  summary: string;
  details: string[];
  technologies: string[];
}

const experiences: ExperienceItem[] = [
  {
    id: "dfw-llc",
    company: "DFW-LLC",
    companyUrl: "https://dfw-llc.com",
    role: "Software Developer",
    period: "July 2026 - Present",
    status: "Active",
    logoUrl: "/dfw-llc.png",
    logoFallback: "DFW",
    summary: "Developing scalable backend services, full-stack web applications, and automated deployment infrastructure.",
    details: [
      "Engineered robust web applications and backend APIs using modern frameworks and clean architecture.",
      "Built automated CI/CD deployment pipelines and containerized services with Docker.",
      "Developed and integrated RESTful APIs, database solutions, and distributed service components.",
      "Collaborated across cross-functional teams to design, test, and ship high-performance software features.",
    ],
    technologies: ["TypeScript", "React", "Node.js", "Python", "Docker", "CI/CD", "PostgreSQL", "AWS"],
  },
  {
    id: "makro-ltd",
    company: "Makro Ltd.",
    companyUrl: "https://makro.com",
    role: "IT Support Technician",
    period: "March 2025 - August 2025",
    status: "Done",
    logoFallback: "MK",
    summary: "Delivered comprehensive IT support, hardware diagnostics, network troubleshooting, and systems administration.",
    details: [
      "Provided Tier-1 and Tier-2 technical support for workstations, network hardware, and peripherals.",
      "Configured and deployed user workstations, operating system images, and security software.",
      "Diagnosed and resolved complex network connectivity, DNS, and hardware performance issues.",
      "Maintained IT asset inventories, documentation, and user provisioning workflows.",
    ],
    technologies: ["IT Support", "Networking", "Windows/Linux Admin", "Hardware Troubleshooting", "Ticketing Systems"],
  },
];

export const WorkExperienceSection = () => {
  const [expandedId, setExpandedId] = useState<string | null>("dfw-llc");

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="experience" className="section-shell section-block">
      <div className="section-heading">
        <div>
          <p className="eyebrow">THE PATH SO FAR</p>
          <h2 className="section-title">Experience</h2>
        </div>
      </div>

      <div className="relative ml-1 border-l border-white/[0.12] pl-5 sm:ml-2 sm:pl-8">
        <div className="flex flex-col gap-9">
          {experiences.map((exp) => {
            const isExpanded = expandedId === exp.id;

            return (
              <article key={exp.id} className="relative">
                <span
                  className={`absolute -left-[1.65rem] top-2 h-2 w-2 rounded-full ring-[5px] ring-[#050505] sm:-left-[2.4rem] ${
                    exp.status === "Active" ? "bg-emerald-400" : "bg-zinc-600"
                  }`}
                  aria-hidden="true"
                />
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={`${exp.id}-details`}
                  onClick={() => toggleExpand(exp.id)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/[0.1] bg-[#111113] p-1">
                      {exp.logoUrl ? (
                        <Image
                          src={exp.logoUrl}
                          alt={`${exp.company} logo`}
                          width={32}
                          height={32}
                          className="object-contain"
                        />
                      ) : (
                        <span className="font-semibold text-xs text-zinc-300">
                          {exp.logoFallback || <Briefcase size={15} />}
                        </span>
                      )}
                    </span>
                    <span className="flex min-w-0 flex-col gap-1">
                      <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="text-sm font-semibold text-white">{exp.company}</span>
                        <span className={`font-mono text-[9px] tracking-wide ${
                          exp.status === "Active" ? "text-emerald-400" : "text-zinc-500"
                        }`}>
                          {exp.status === "Active" ? "CURRENT" : "PAST"}
                        </span>
                      </span>
                      <span className="text-xs text-zinc-400">{exp.role}</span>
                    </span>
                  </span>

                  <span className="flex shrink-0 items-center gap-3 text-right">
                    <span className="hidden font-mono text-[10px] text-zinc-500 sm:block">
                      {exp.period}
                    </span>
                    <ChevronDown
                      size={15}
                      className={`text-zinc-500 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                    />
                  </span>
                </button>

                <span className="mt-2 block font-mono text-[10px] text-zinc-500 sm:hidden">
                  {exp.period}
                </span>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      id={`${exp.id}-details`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="max-w-3xl pt-4">
                        <p className="text-sm leading-6 text-zinc-300">{exp.summary}</p>
                        <ul className="mt-3 flex flex-col gap-2 text-xs leading-5 text-zinc-500">
                          {exp.details.map((detail) => (
                            <li key={detail} className="flex gap-2.5">
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400/70" />
                              {detail}
                            </li>
                          ))}
                        </ul>
                        <p className="mt-4 border-t border-white/[0.08] pt-3 text-[11px] leading-5 text-zinc-500">
                          <span className="mr-2 font-mono text-[9px] tracking-wide text-zinc-600">TOOLING</span>
                          {exp.technologies.join("  ·  ")}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
