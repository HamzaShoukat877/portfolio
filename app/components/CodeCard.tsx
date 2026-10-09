"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CODE } from "../data";

export function CodeCard() {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(CODE.length); return; }
    const id = setInterval(() => setN((v) => (v > CODE.length + 40 ? 0 : v + 1)), 55);
    return () => clearInterval(id);
  }, []);
  return (
    <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="rounded-2xl border border-fg/10 bg-surface/80 shadow-2xl shadow-acc/20 backdrop-blur">
      <div className="flex items-center gap-2 border-b border-fg/10 px-4 py-3">
        <i className="h-3 w-3 rounded-full bg-red-400" /><i className="h-3 w-3 rounded-full bg-yellow-400" /><i className="h-3 w-3 rounded-full bg-green-400" />
        <span className="ml-3 text-xs text-fg/50">hamza.rb</span>
      </div>
      <pre className="min-h-[16rem] overflow-hidden whitespace-pre-wrap p-5 font-mono text-[13px] leading-6 text-acc2">{CODE.slice(0, n)}<span className="animate-pulse">|</span></pre>
    </motion.div>
  );
}
