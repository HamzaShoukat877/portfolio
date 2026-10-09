"use client";
import { ReactNode } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export function Magnet({ href, children }: { href: string; children: ReactNode }) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 14 }), sy = useSpring(y, { stiffness: 220, damping: 14 });
  return (
    <motion.a href={href} style={{ x: sx, y: sy }} className="inline-block rounded-full bg-acc px-8 py-4 font-semibold text-bg shadow-lg shadow-acc/30"
      onMouseMove={(e) => { const b = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - b.left - b.width / 2) * 0.35); y.set((e.clientY - b.top - b.height / 2) * 0.5); }}
      onMouseLeave={() => { x.set(0); y.set(0); }}>{children}</motion.a>
  );
}
