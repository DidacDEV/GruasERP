"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  children: React.ReactNode;
  variant?: "fade-up" | "fade-in" | "zoom-in";
};

export const AnimatedFeatureSection = ({ children, variant = "fade-up" }: Props) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const elements = ref.current?.querySelectorAll(".animate-item") ?? [];
      elements.forEach((el, i) => {
        const tl = gsap.timeline();
        switch (variant) {
          case "fade-up":
            tl.fromTo(el, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" });
            break;
          case "fade-in":
            tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power3.out" });
            break;
          case "zoom-in":
            tl.fromTo(el, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: "power3.out" });
            break;
          default:
            tl.fromTo(el, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" });
        }
        // stagger via delay
        tl.delay(i * 0.05);
        ScrollTrigger.create({
          trigger: el,
          start: "top 80%",
          onEnter: () => tl.play(0),
          onEnterBack: () => tl.play(0),
          once: true,
        });
      });
    }, ref);
    return () => ctx.revert();
  }, [variant]);

  return <div ref={ref} className="relative">{children}</div>;
};