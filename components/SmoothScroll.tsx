"use client";
import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, MOTION } from "@/lib/gsap";

const ScrollTo = createContext<(id: string) => void>(() => {});
export const useScrollTo = () => useContext(ScrollTo);

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!window.matchMedia(MOTION).matches) return;
    const l = new Lenis();
    lenis.current = l;
    const tick = (t: number) => l.raf(t * 1000);
    l.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
      lenis.current = null;
    };
  }, []);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis.current) {
      lenis.current.scrollTo(el, { duration: 2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    } else {
      el.scrollIntoView();
    }
  }, []);

  return <ScrollTo.Provider value={scrollTo}>{children}</ScrollTo.Provider>;
}
