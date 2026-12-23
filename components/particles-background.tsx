"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    particlesJS?: (tagId: string, params: Record<string, unknown>) => void;
  }
}

const PURPLE = "#a855f7";

export default function ParticlesBackground() {
  useEffect(() => {
    let cancelled = false;

    import("particles.js").then(() => {
      if (cancelled || !window.particlesJS) return;
      if (document.querySelector("#particles-js canvas")) return;

      window.particlesJS("particles-js", {
        particles: {
          number: {
            value: 60,
            density: { enable: true, value_area: 900 },
          },
          color: { value: PURPLE },
          shape: { type: "circle" },
          opacity: {
            value: 0.5,
            random: true,
            anim: { enable: false },
          },
          size: {
            value: 2.5,
            random: true,
            anim: { enable: false },
          },
          line_linked: {
            enable: true,
            distance: 130,
            color: PURPLE,
            opacity: 0.25,
            width: 1,
          },
          move: {
            enable: true,
            speed: 1.2,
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
