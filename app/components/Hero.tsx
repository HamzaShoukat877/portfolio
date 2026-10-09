"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CodeCard } from "./CodeCard";
import { Magnet } from "./Magnet";
import { Parallax } from "./Parallax";
import { link } from "../data";

export function Hero({ ready }: { ready: boolean }) {
  const words = "Full-stack engineer building web products people enjoy using.".split(" ");
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);
  return (
<motion.section ref={ref} style={{ opacity, scale, y }} className="mx-auto grid min-h-[88vh] max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-[1.2fr_1fr]">{ready && <>
          <div>
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full border border-fg/10 bg-surface/70 px-4 py-1.5 text-sm text-fg/80">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" /></span>
              Open to new opportunities
            </motion.p>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl" aria-label={words.join(" ")}>
              {words.map((w, i) => (
                <span key={i} aria-hidden="true" className="mr-3 inline-block overflow-hidden pb-2 align-bottom"><motion.span initial={{ y: "110%", rotate: 4 }} animate={{ y: 0, rotate: 0 }} transition={{ delay: 0.1 + i * 0.07, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className={`inline-block ${i > 3 ? "bg-gradient-to-r from-acc to-acc2 bg-clip-text text-transparent" : ""}`}>{w}</motion.span></span>
              ))}
            </h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.8 }} className="mt-6 max-w-[52ch] text-lg leading-relaxed text-fg/70">
              I'm Hamza, a full-stack engineer. I build Rails and Next.js products from the database to the last animation frame. Available with a one-month notice period.
            </motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="mt-8 flex flex-wrap items-center gap-6">
              <Magnet href="#projects">See my work</Magnet>
              <a href="/resume.pdf" className={link}>Download resume</a>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, duration: 0.9 }}><Parallax speed={60}><CodeCard /></Parallax></motion.div></>}
        </motion.section>
  );
}
