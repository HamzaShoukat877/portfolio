"use client";
import { ReactNode } from "react";
import { motion } from "framer-motion";

export const Reveal = ({ children, d = 0, cls = "" }: { children: ReactNode; d?: number; cls?: string }) => (
  <motion.div className={cls} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.65, delay: d, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
);

export const Title = ({ children }: { children: ReactNode }) => <Reveal><h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">{children}</h2></Reveal>;
