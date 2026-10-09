"use client";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
<header className="sticky top-4 z-40 mx-auto flex max-w-3xl items-center justify-between gap-6 rounded-full border border-fg/10 bg-surface/70 px-5 py-2.5 backdrop-blur-xl">
        <span className="font-display font-bold">Hamza</span>
        <nav className="hidden gap-6 text-sm text-fg/70 sm:flex">
          {["about", "projects", "stack", "contact"].map((s) => <a key={s} href={`#${s}`} className="ul pb-1 capitalize hover:text-acc">{s}</a>)}
        </nav>
        <ThemeToggle />
      </header>
  );
}
