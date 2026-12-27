"use client";
import { Reveal, Title } from "./Reveal";
import { Spot } from "./Spot";
import { Count } from "./Count";
import { Portrait } from "./Portrait";
import { WORK } from "../data";

export function About() {
  return (
<section id="about" className="mx-auto max-w-6xl px-6 py-28">
          <Title>About me</Title>
          <div className="mt-12 grid gap-4 md:grid-cols-6">
            <Reveal cls="md:col-span-4"><Spot cls="h-full"><div className="flex flex-col gap-6 sm:flex-row"><Portrait /><div><p className="font-display text-2xl font-semibold">Six years of shipping, still curious.</p><p className="mt-3 max-w-[60ch] text-fg/70">I work across the stack, from PostgreSQL schemas and Rails APIs to responsive Next.js interfaces. I spent six years building web apps for US clients at Amento Tech, reviewing pull requests and mentoring teammates.</p></div></div></Spot></Reveal>
            <Reveal d={0.1} cls="md:col-span-2"><Spot cls="h-full"><p className="font-display text-6xl font-bold text-acc"><Count to={6} suffix="+" /></p><p className="mt-2 text-fg/70">years of experience</p></Spot></Reveal>
            <Reveal cls="md:col-span-2"><Spot cls="h-full"><p className="font-display text-6xl font-bold text-acc2"><Count to={35} suffix="%" /></p><p className="mt-2 text-fg/70">faster page loads from front-end optimization</p></Spot></Reveal>
            <Reveal d={0.1} cls="md:col-span-4"><Spot cls="h-full"><p className="font-display text-2xl font-semibold">Full-Stack Software Engineer, Amento Tech</p><p className="text-sm text-fg/50">September 2020 to October 2026.</p>
              <ul className="mt-4 space-y-3 text-fg/75">{WORK.map((w) => <li key={w} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-acc" />{w}</li>)}</ul></Spot></Reveal>
          </div>
        </section>
  );
}
