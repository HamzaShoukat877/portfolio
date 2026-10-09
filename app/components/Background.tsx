"use client";
import { motion, useScroll, useSpring } from "framer-motion";

export function Background() {
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return (
    <>
      <div className="dots" />
      <div className="blob left-[-8%] top-[-10%] h-[28rem] w-[28rem] bg-acc" />
      <div className="blob bottom-[5%] right-[-6%] h-[26rem] w-[26rem] bg-acc2" style={{ animationDelay: "-6s" }} />
      <motion.div style={{ scaleX: bar }} className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-acc to-acc2" />
    </>
  );
}
