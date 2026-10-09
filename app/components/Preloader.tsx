"use client";
import { useEffect, useState } from "react";
import { motion, animate } from "framer-motion";

export function Preloader({ done }: { done: (v: boolean) => void }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { done(true); return; }
    const c = animate(0, 100, { duration: 4.5, ease: "easeInOut", onUpdate: (v) => setN(Math.round(v)), onComplete: () => setTimeout(() => done(true), 250) });
    return () => c.stop();
  }, [done]);
  return (
    <motion.div exit={{ y: "-100%" }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }} className="fixed inset-0 z-[200] flex flex-col justify-between bg-bg p-8 md:p-12">
      <p className="font-display text-xl font-bold">Hamza Shoukat</p>
      <div className="flex items-end justify-between">
        <p className="max-w-[16ch] text-fg/60">Full-stack engineer</p>
        <p className="font-display text-[22vw] font-bold leading-none text-acc">{n}</p>
      </div>
      <motion.div style={{ scaleX: n / 100 }} className="absolute inset-x-0 bottom-0 h-1 origin-left bg-gradient-to-r from-acc to-acc2" />
    </motion.div>
  );
}
