"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { Spot } from "./Spot";
import type { Project } from "../data";

// The bundled project artwork is stored as SVG files in public/projects.
const EXTS = ["svg"];

export function ProjectCard({ p, i }: { p: Project; i: number }) {
  const [k, setK] = useState(0);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const im = ref.current;
    if (im && im.complete && im.naturalWidth === 0) setK((v) => v + 1);
  }, [k]);
  return (
    <Reveal d={(i % 3) * 0.08}>
      <a href={p.href ?? "#projects"} data-cursor="view" target={p.href ? "_blank" : undefined} rel="noopener noreferrer" className="group block h-full">
        <Spot cls="h-full !p-3 transition-transform duration-500 group-hover:-translate-y-2">
          <motion.div initial={{ clipPath: "inset(0 0 100% 0)" }} whileInView={{ clipPath: "inset(0 0 0% 0)" }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[16/10] overflow-hidden rounded-2xl" style={{ background: `linear-gradient(135deg,hsl(${p.h} 45% 38%),hsl(${p.h + 25} 50% 16%))` }}>
            {k < EXTS.length && (
              <img ref={ref} key={k} src={`/projects/${p.s}.${EXTS[k]}`} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" onError={() => setK((v) => v + 1)} />
            )}
          </motion.div>
          <div className="p-3 pt-4">
            <h3 className="font-display text-2xl font-bold">{p.n}</h3>
            <p className="mt-1 text-sm text-acc2">{p.t}</p>
            <p className="mt-3 text-fg/70">{p.d}</p>
          </div>
        </Spot>
      </a>
    </Reveal>
  );
}
