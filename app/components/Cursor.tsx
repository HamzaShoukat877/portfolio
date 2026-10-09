"use client";
import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 220, damping: 22 }), ry = useSpring(y, { stiffness: 220, damping: 22 });
  const [mode, setMode] = useState<"idle" | "link" | "view">("idle");
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setOn(true);
    const mv = (e: PointerEvent) => { x.set(e.clientX); y.set(e.clientY); };
    const ov = (e: MouseEvent) => { const t = e.target as HTMLElement; setMode(t.closest("[data-cursor='view']") ? "view" : t.closest("a,button") ? "link" : "idle"); };
    window.addEventListener("pointermove", mv); window.addEventListener("mouseover", ov);
    document.documentElement.classList.add("nocursor");
    return () => { window.removeEventListener("pointermove", mv); window.removeEventListener("mouseover", ov); document.documentElement.classList.remove("nocursor"); };
  }, [x, y]);
  if (!on) return null;
  const size = mode === "idle" ? 36 : mode === "link" ? 64 : 92;
  return (
    <>
      <motion.div style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-[100] -ml-1 -mt-1 h-2 w-2 rounded-full bg-acc" />
      <motion.div style={{ x: rx, y: ry }} className="pointer-events-none fixed left-0 top-0 z-[99] h-0 w-0">
        <motion.div animate={{ width: size, height: size }} transition={{ type: "spring", stiffness: 300, damping: 22 }}
          className="absolute left-0 top-0 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-acc/70 bg-acc/10 backdrop-blur-[1px]">
          {mode === "view" && <span className="text-xs font-semibold text-acc">View</span>}
        </motion.div>
      </motion.div>
    </>
  );
}
