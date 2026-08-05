import React from "react";
import { SOCIALS, CONTACT } from "../data/socials";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 text-sm font-bold text-white">
            SH
          </span>
          <span className="font-display text-sm font-semibold text-white">
            {CONTACT.name}
          </span>
        </div>

        <p className="text-xs text-slate-500">
          &copy; {new Date().getFullYear()} {CONTACT.name}. Built with React &amp; Tailwind CSS.
        </p>

        <div className="flex items-center gap-4">
          {SOCIALS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              aria-label={label}
              className="text-slate-400 transition-colors hover:text-cyan-300"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
