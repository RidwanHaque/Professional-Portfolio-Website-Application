"use client"
//this converts the code below into a client component
//we need to do this because we are using framer motion and next/image which are client components

import Image from 'next/image'
import React from 'react'
import { motion } from 'framer-motion'
//import { FaLinkedin, FaGithub } from "react-icons/fa";
import { BsArrowRight, BsLinkedin } from "react-icons/bs";
import { HiDownload } from "react-icons/hi";
import { FaGithubSquare } from "react-icons/fa";

import { useSectionInView } from '@/lib/hooks';
import { useActiveSectionContext } from '@/context/active-section-context';

export default function Intro() {
 const {ref} = useSectionInView('Home', 0.5);
  const { setActiveSection, setTimeOfLastClick, } =
    useActiveSectionContext();


  return (
    <section
      ref={ref}
      id="home"
      className="mb-24 w-full max-w-[72rem] scroll-mt-28"
    >
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          className="hero-card chip-panel px-6 py-8 sm:px-10 sm:py-10 text-center lg:text-left"
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "tween", duration: 0.5 }}
        >
          <p className="hero-eyebrow">Silicon systems + embedded intelligence</p>
          <motion.h1
            className="hero-title font-display mt-4 text-2xl sm:text-3xl lg:text-4xl leading-tight font-bold"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "tween", duration: 0.6, delay: 0.1 }}
          >
            I am Ridwan.
          </motion.h1>
          <p className="mt-4 text-base sm:text-lg text-[color:var(--muted)]">
            Computer Engineering major with a Materials Science Engineering
            minor at Georgia Tech, building systems at the intersection of chip
            design, embedded hardware, and real-world impact.
          </p>
          <p className="mt-3 text-base sm:text-lg text-[color:var(--muted)]">
            Looking for full-time roles in technology that improves lives and
            expands the frontier of human capability.
          </p>

          <div className="mt-6 flex flex-wrap justify-center lg:justify-start gap-2 text-xs sm:text-sm">
            {[
              "Medical devices & biomedical systems",
              "Semiconductors & computer chips",
              "Aerospace & space exploration",
            ].map((label) => (
              <span key={label} className="chip-pill px-3 py-1">
                {label}
              </span>
            ))}
          </div>

          <motion.div
            className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 text-base font-medium"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <a
              href="#contact"
              className="group btn-primary px-7 py-3 flex items-center gap-2 outline-none focus:scale-110 hover:scale-110 active:scale-105 transition"
              onClick={() =>{
                setActiveSection("Contact");
                setTimeOfLastClick(Date.now());
              }}
            >
              Contact me
              <BsArrowRight className="opacity-70 group-hover:translate-x-1 transition" />
            </a>

            <a
              className="group btn-secondary px-7 py-3 flex items-center gap-2 outline-none focus:scale-110 hover:scale-110 active:scale-105 transition cursor-pointer"
              href="/RidwanHaque_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV
              <HiDownload className="opacity-60 group-hover:translate-y-1 transition" />
            </a>

            <a
              className="icon-btn flex h-12 w-12 items-center justify-center text-xl focus:scale-[1.15] hover:scale-[1.15] active:scale-105 transition cursor-pointer"
              href="https://www.linkedin.com/in/ridwanhaque0942/"
              target="_blank"
            >
              <BsLinkedin />
            </a>

            <a
              className="icon-btn flex h-12 w-12 items-center justify-center text-xl focus:scale-[1.15] hover:scale-[1.15] active:scale-105 transition cursor-pointer"
              href="https://github.com/ridwanhaque"
              target="_blank"
            >
              <FaGithubSquare />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-[22rem] sm:max-w-[26rem]"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "tween", duration: 0.6, delay: 0.15 }}
        >
          <div className="relative z-10 border border-[color:var(--line)] bg-[color:var(--surface)] p-4">
            <Image
              src="/newmephoto.png"
              alt="Ridwan Portrait"
              width={520}
              height={640}
              quality={95}
              priority={true}
              className="w-full h-auto object-contain"
            />
          </div>
        </motion.div>
      </div>

      <motion.div
        className="mt-12 flex justify-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "tween", duration: 0.5, delay: 0.45 }}
      >
        <motion.div
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          className="will-change-transform"
        >
          <motion.div
            whileHover={{ scale: 1.28 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 900, damping: 20, mass: 0.45 }}
            className="will-change-transform"
          >
            <Image
              src="/twistient.png"
              alt="Twistient"
              width={320}
              height={320}
              quality={95}
              className="w-80 h-80 object-contain"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
