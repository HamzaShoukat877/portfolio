"use client";
import { motion } from "framer-motion";
import { Reveal, Title } from "./Reveal";
import { Spot } from "./Spot";
import { GROUPS } from "../data";

export function Stack() {
  return (
<section id="stack" className="mx-auto max-w-6xl px-6 py-20">
          <Title>Tools I use</Title>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {GROUPS.map(([g, items], i) => (
              <Reveal key={g} d={i * 0.08}><Spot cls="h-full"><p className="font-display text-xl font-semibold">{g}</p>
                <div className="mt-4 flex flex-wrap gap-2">{items.map((t) => <motion.span whileHover={{ y: -3, scale: 1.05 }} key={t} className="rounded-full border border-fg/15 px-4 py-1.5 text-sm">{t}</motion.span>)}</div></Spot></Reveal>
            ))}
          </div>
          <p className="mt-6 text-fg/60">Currently learning NestJS.</p>
        </section>
  );
}
