"use client";

import { useTheme } from "@/context/theme-context";
import React from "react";
import { BsMoon, BsSun } from "react-icons/bs";

export default function ThemeSwitch() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className="theme-toggle fixed top-4 right-4 sm:top-6 sm:right-6 z-[100000] glass-panel w-[3rem] h-[3rem] flex items-center justify-center hover:scale-[1.15] active:scale-105 transition-all"
      onClick={toggleTheme}
    >
      {theme === "light" ? (
        <BsSun className="text-[color:var(--accent)]" />
      ) : (
        <BsMoon className="text-[color:var(--accent)]" />
      )}
    </button>
  );
}