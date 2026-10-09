"use client";
import { motion } from "framer-motion";

export function Portrait() {
  return (
    <motion.div initial={{ clipPath: "inset(0 100% 0 0)" }} whileInView={{ clipPath: "inset(0 0% 0 0)" }} viewport={{ once: true }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="relative h-40 w-40 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-acc to-acc2">
      <span className="absolute inset-0 grid place-items-center font-display text-5xl font-bold text-bg/90">HS</span>
    </motion.div>
  );
}
