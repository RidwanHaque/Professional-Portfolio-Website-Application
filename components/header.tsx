"use client";

import React from "react";
import { motion } from "framer-motion";
import { links } from "@/lib/data";
import Link from "next/link";
import clsx from "clsx";
import { useActiveSectionContext } from "@/context/active-section-context";

export default function Header() {
  const { activeSection, setActiveSection, setTimeOfLastClick } =
    useActiveSectionContext();

  return (
    <header className="fixed top-0 left-0 w-full z-[99999] isolate">
      <nav className="glass-panel fixed top-0 left-1/2 z-[99999] w-full -translate-x-1/2 px-3 py-3 sm:top-6 sm:flex sm:h-[3.25rem] sm:w-[min(90vw,44rem)] sm:items-center sm:justify-center sm:px-4 sm:py-0">
        <motion.ul
          className="flex w-full flex-wrap items-center justify-center gap-x-1 gap-y-1 pr-14 text-[0.8rem] font-medium text-[color:var(--muted)] sm:flex-nowrap sm:gap-4 sm:pr-0 sm:text-[0.85rem]"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          {links.map((link) => (
            <motion.li
              className="relative flex items-center justify-center"
              key={link.hash}
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
            >
              <Link
                className={clsx(
                  "relative flex items-center justify-center px-3 py-2 transition text-[color:var(--muted)] hover:text-[color:var(--text)]",
                  {
                    "text-[color:var(--text)]": activeSection === link.name,
                  }
                )}
                href={link.hash}
                onClick={() => {
                  setActiveSection(link.name);
                  setTimeOfLastClick(Date.now());
                }}
              >
                <span className="relative z-10">{link.name}</span>

                {link.name === activeSection && (
                  <motion.span
                    className="bg-[color:var(--surface-2)] border border-[color:var(--line)] rounded-none absolute inset-0 z-0"
                    layoutId="activeSection"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  ></motion.span>
                )}
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </nav>
    </header>
  );
}
