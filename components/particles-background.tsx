"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    particlesJS?: (tagId: string, params: Record<string, unknown>) => void;
  }
}

const PURPLE = "#c084fc";

export default function ParticlesBackground() {
  useEffect(() => {
    let cancelled = false;

    import("particles.js").then(() => {
      if (cancelled || !window.particlesJS) return;
      if (document.querySelector("#particles-js canvas")) return;

      window.particlesJS("particles-js", {
        particles: {
          number: {
            value: 110,
            density: { enable: true, value_area: 900 },
          },
          color: { value: PURPLE },
          shape: { type: "circle" },
          opacity: {
            value: 0.85,
            random: true,
            anim: { enable: false },
          },
          size: {
            value: 3.5,
            random: true,
            anim: { enable: false },
          },
          line_linked: {
            enable: true,
            distance: 150,
            color: PURPLE,
            opacity: 0.55,
            width: 1.2,
          },
          move: {
            enable: true,
            speed: 1.4,
            direction: "none",
            random: true,
            straight: false,
            out_mode: "out",
            bounce: false,
            attract: { enable: false },
          },
        },
        interactivity: {
          detect_on: "canvas",
          events: {
            onhover: { enable: false },
            onclick: { enable: false },
            resize: true,
          },
        },
        retina_detect: true,
      });
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div
      id="particles-js"
      className="particles-bg fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}
