"use client";
import { useEffect, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";

export function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const r = useRef<HTMLSpanElement>(null);
  const v = useInView(r, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => { if (!v) return; const c = animate(0, to, { duration: 1.6, onUpdate: (x) => setN(Math.round(x)) }); return () => c.stop(); }, [v, to]);
  return <span ref={r}>{n}{suffix}</span>;
}
