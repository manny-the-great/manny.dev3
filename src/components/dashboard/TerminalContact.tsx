"use client";

import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

const contactLinks = [
  {
    label: "GitHub",
    value: "github.com/manny-the-great",
    href: "https://github.com/manny-the-great",
    icon: Github,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/emmanuel-johnson",
    href: "https://www.linkedin.com/in/emmanuel-johnson-623a69266/",
    icon: Linkedin,
  },
];

export const TerminalContact = () => (
  <section id="contact" className="section-shell section-block pb-24">
    <div className="contact-panel">
      <div>
        <p className="eyebrow">NEXT UP</p>
        <h2 className="mt-4 max-w-xl font-heading text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
          Have a good problem to solve?
        </h2>
        <p className="mt-3 max-w-lg text-sm leading-6 text-zinc-400">
          I&apos;m always interested in thoughtful work across software, backend systems, and web3.
        </p>
        <a href="mailto:emmanuel.johnson.ox@gmail.com" className="button-primary mt-7">
          <Mail size={14} /> Get in touch <ArrowUpRight size={14} />
        </a>
      </div>

      <div className="flex flex-col border-t border-white/[0.1] pt-3 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
        {contactLinks.map(({ label, value, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 border-b border-white/[0.08] py-4"
          >
            <span className="flex items-center gap-3">
              <Icon size={16} className="text-zinc-500 transition-colors group-hover:text-emerald-300" />
              <span>
                <span className="block text-xs font-medium text-zinc-200">{label}</span>
                <span className="mt-1 block text-[11px] text-zinc-500">{value}</span>
              </span>
            </span>
            <ArrowUpRight size={14} className="shrink-0 text-zinc-600 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-300" />
          </a>
        ))}
        <a
          href="/Emmanuel-Johnson-CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-4 py-4"
        >
          <span className="text-xs font-medium text-zinc-300">View résumé</span>
          <ArrowUpRight size={14} className="text-zinc-600 transition-colors group-hover:text-emerald-300" />
        </a>
      </div>
    </div>
  </section>
);
