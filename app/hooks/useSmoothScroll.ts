"use client";
import { useEffect, useRef } from "react";
import Lenis from "lenis";

// Smooth scrolling (Lenis). Scroll stays locked until the intro finishes.
export function useSmoothScroll(ready: boolean) {
  const lenis = useRef<Lenis | null>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ lerp: 0.1, anchors: true });
    l.stop();
    lenis.current = l;
    let id = requestAnimationFrame(function raf(t) { l.raf(t); id = requestAnimationFrame(raf); });
    return () => { cancelAnimationFrame(id); l.destroy(); lenis.current = null; };
  }, []);
  useEffect(() => {
    document.body.style.overflow = ready ? "" : "hidden";
    if (ready) lenis.current?.start();
  }, [ready]);
}
