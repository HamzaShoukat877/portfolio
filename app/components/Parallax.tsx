"use client";
import { useRef, ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function Parallax({ children, speed = 60 }: { children: ReactNode; speed?: number }) {
  const r = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: r, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  return <motion.div ref={r} style={{ y }}>{children}</motion.div>;
}
