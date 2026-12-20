"use client";

const skillGroups = [
  {
    number: "01",
    title: "Blockchain",
    skills: ["Solidity", "EVM architecture", "Smart contracts", "Foundry", "Hardhat"],
  },
  {
    number: "02",
    title: "Backend",
    skills: ["Node.js", "TypeScript", "REST APIs", "Python", "PostgreSQL"],
  },
  {
    number: "03",
    title: "Product",
    skills: ["React", "Next.js", "JavaScript", "Responsive UI"],
  },
  {
    number: "04",
    title: "Infrastructure",
    skills: ["Docker", "CI/CD", "Git", "AWS", "Firebase"],
  },
];

export const TechStackGrid = () => (
  <section id="skills" className="section-shell section-block">
    <div className="section-heading">
      <div>
        <p className="eyebrow">THE TOOLKIT</p>
        <h2 className="section-title">What I work with</h2>
      </div>
      <p className="hidden max-w-xs text-sm leading-6 text-zinc-500 md:block">
        A focused set of tools for building across the stack.
      </p>
    </div>

    <div className="grid border-t border-white/[0.1] sm:grid-cols-2 sm:gap-x-12">
      {skillGroups.map((group) => (
        <article
          key={group.number}
          className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-white/[0.08] py-5 sm:gap-5 sm:py-6"
        >
          <span className="pt-1 font-mono text-[10px] text-emerald-400/80">
            {group.number}
          </span>
          <div>
            <h3 className="text-sm font-semibold text-zinc-100">{group.title}</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-500">
              {group.skills.join("  ·  ")}
            </p>
          </div>
        </article>
      ))}
    </div>
  </section>
);
