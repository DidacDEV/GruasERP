'use client';

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutUsContent() {
  useEffect(() => {
    // Hero animation (non-scroll) - ensure start hidden then animate in
    gsap.set(".hero-text", { y: 50, opacity: 0 });
    gsap.to(".hero-text", {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: "power3.out",
    });

    gsap.fromTo(
      ".hero-image-placeholder",
      { opacity: 0, scale: 0.9 },
      {
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: "elastic.out(1, 0.5)",
        delay: 0.3,
      }
    );

    // ---- Story section ----
    gsap.set(".story-section", { y: 20, opacity: 0 });
    gsap.to(".story-section", {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".story-section",
        start: "top bottom-=100", // earlier trigger
        toggleActions: "play none none reverse",
      },
    });

    // ---- Timeline items ----
    gsap.set(".timeline-item", { x: -30, opacity: 0 });
    gsap.to(".timeline-item", {
      x: 0,
      opacity: 1,
      duration: 0.6,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".timeline",
        start: "top bottom-=100",
        toggleActions: "play none none reverse",
      },
    });

    // ---- Photos ----
    gsap.set(".photo-grid img", { scale: 0.9, opacity: 0 });
    gsap.to(".photo-grid img", {
      scale: 1,
      opacity: 1,
      duration: 0.5,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".photos-section",
        start: "top bottom-=100",
        toggleActions: "play none none reverse",
      },
    });

    // ---- Values section ----
    gsap.set(".values-section h2, .value-card", { y: 20, opacity: 0 });
    gsap.to(".values-section h2, .value-card", {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".values-section",
        start: "top bottom-=100",
        toggleActions: "play none none reverse",
      },
    });
  }, []);

  return (
    <>
      {/* Content will be injected from the parent */}
    </>
  );
}