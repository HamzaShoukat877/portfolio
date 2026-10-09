"use client";
import { Reveal } from "./Reveal";
import { Spot } from "./Spot";
import { Magnet } from "./Magnet";
import { L, link } from "../data";

export function Contact() {
  return (
<section id="contact" className="mx-auto max-w-6xl px-6 pb-24 pt-20">
          <Reveal><Spot cls="!p-10 text-center md:!p-16">
            <h2 className="font-display text-4xl font-bold tracking-tight md:text-7xl">Let's build something.</h2>
            <p className="mx-auto mt-4 max-w-[50ch] text-fg/70">Hiring for a full-stack or front-end role, or have a project in mind? I'd like to hear about it.</p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-8">
              <Magnet href={L.mail}>Email Hamza</Magnet>
              <a href={L.gh} className={link}>GitHub</a><a href={L.li} className={link}>LinkedIn</a>
            </div>
          </Spot></Reveal>
          <p className="mt-10 text-center text-sm text-fg/50">&copy; 2026 Hamza Shoukat</p>
        </section>
  );
}
