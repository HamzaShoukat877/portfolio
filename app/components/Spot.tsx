"use client";
import { ReactNode } from "react";

export const Spot = ({ children, cls = "" }: { children: ReactNode; cls?: string }) => (
  <div onMouseMove={(e) => { const b = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--x", e.clientX - b.left + "px"); e.currentTarget.style.setProperty("--y", e.clientY - b.top + "px"); }}
    className={`spot relative overflow-hidden rounded-3xl border border-fg/10 bg-surface/70 p-6 backdrop-blur ${cls}`}>{children}</div>
);
