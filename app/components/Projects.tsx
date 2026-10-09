"use client";
import { PROJECTS } from "../data";
import { Title } from "./Reveal";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-20">
      <Title>Selected work</Title>
      <p className="mt-3 text-fg/60">Cards with a link open the live product.</p>
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((p, i) => <ProjectCard key={p.n} p={p} i={i} />)}
      </div>
    </section>
  );
}
