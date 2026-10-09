"use client";
import { motion, useScroll, useVelocity, useSpring, useTransform, useMotionValue, useAnimationFrame, useReducedMotion } from "framer-motion";
import { STACK } from "../data";

export function Marquee() {
  const reduce = useReducedMotion();
  const pos = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { stiffness: 80, damping: 30 });
  const boost = useTransform(vel, [-3000, 3000], [-6, 6]);
  useAnimationFrame((_, dt) => {
    if (reduce) return;
    const next = pos.get() + (dt / 1000) * 1.6 * (1 + boost.get());
    pos.set(((next % 25) + 25) % 25);
  });
  const x = useTransform(pos, (v) => `-${v}%`);
  const items = [...STACK, ...STACK, ...STACK, ...STACK];
  return (
    <div className="fade-x overflow-hidden border-y border-fg/10 py-5">
      <motion.div style={{ x }} className="flex w-max gap-10 text-lg font-medium text-fg/60">
        {items.map((s, i) => <span key={i} className="whitespace-nowrap">{s}</span>)}
      </motion.div>
    </div>
  );
}
