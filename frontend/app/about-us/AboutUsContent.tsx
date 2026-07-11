'use client';

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutUsContent() {
  // Animations
  useEffect(() => {
    // Hero animation
    gsap.from(".hero-text", {
      duration: 1,
      y: 50,
      opacity: 0,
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

    // Story animation
    gsap.from(".story-section", {
      scrollTrigger: {
        trigger: ".story-section",
        start: "top center+=20", // Even earlier trigger
        toggleActions: "play none none reverse",
      },
      duration: 0.8,
      y: 20,
      opacity: 0,
      ease: "power3.out",
    });

    // Timeline animation
    gsap.from(".timeline-item", {
      scrollTrigger: {
        trigger: ".timeline",
        start: "top center+=20", // Even earlier trigger
        toggleActions: "play none none reverse",
      },
      duration: 0.6,
      x: -30,
      opacity: 0,
      stagger: 0.2,
    });

    // Photos animation
    gsap.from(".photo-grid img", {
      scrollTrigger: {
        trigger: ".photos-section",
        start: "top center+=20", // Even earlier trigger
        toggleActions: "play none none reverse",
      },
      duration: 0.5,
      scale: 0.9,
      opacity: 0,
      stagger: 0.15,
    });

    // Values animation - including the title
    gsap.from(".values-section h2, .value-card", {
      scrollTrigger: {
        trigger: ".values-section",
        start: "top center+=20", // Even earlier trigger
        toggleActions: "play none none reverse",
      },
      duration: 0.8,
      y: 20,
      opacity: 0,
      stagger: 0.1,
    });
  }, []);

  return (
    <>
      {/* Content will be injected from the parent */}
    </>
  );
}