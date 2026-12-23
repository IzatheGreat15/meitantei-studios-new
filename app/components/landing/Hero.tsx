"use client";

import Image from "next/image";
import { motion } from "motion/react";

// Photo by Annie Spratt on Unsplash (free to use under the Unsplash License)
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2400&q=80";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

/**
 * The hero keeps the same deep-blue look in both light and dark mode:
 * the photo sits behind a navy → electric-blue gradient taken from the logo.
 */
export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh items-center overflow-hidden bg-[#050a1f]"
    >
      {/* Background photo */}
      <Image
        src={HERO_IMAGE}
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />

      {/* Blue gradient over the photo */}
      <div className="absolute inset-0 -z-10 bg-[#050a1f]/65" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#050a1f] via-[#050a1f]/85 to-brand/45" />
      <div className="absolute -top-40 -right-40 -z-10 h-[38rem] w-[38rem] rounded-full bg-brand-mid/30 blur-3xl" />
      <div className="absolute -bottom-56 left-1/4 -z-10 h-[30rem] w-[30rem] rounded-full bg-brand-cyan/15 blur-3xl" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-linear-to-t from-[#050a1f]/70 to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-[clamp(1.5rem,4vw,3rem)] pt-[clamp(8.5rem,12vw,11rem)] pb-[clamp(4rem,7vw,6rem)] max-md:pt-32">
        <motion.div
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.1 }}
          className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center"
        >
          <motion.h1
            id="hero-title"
            variants={fadeUp}
            className="font-hero text-[clamp(2.65rem,8.6vw,4.25rem)] leading-[1.06] font-normal tracking-[-0.055em] text-white md:text-[clamp(3rem,5.8vw,5.6rem)]"
          >
            Software built around
            <br />
            <span className="bg-linear-to-r from-brand-mid to-brand-cyan bg-clip-text text-transparent">
              how your business runs.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-8 max-w-[38rem] text-base leading-[1.8] text-pretty text-white/70 md:text-[1.1rem]"
          >
            We build software solutions to automate admin and repetitive tasks around how your team already works.
            You work directly with the developer building it — think of it as your personal software developer.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-5 font-ui text-[0.95rem]"
          >
            <a
              href="#contact"
              className="inline-flex items-center rounded-full bg-brand px-[1.4rem] py-4 font-semibold text-white shadow-lg shadow-brand/30 transition-colors hover:bg-brand-mid"
            >
              Talk to a developer
            </a>
            <a
              href="#services"
              className="inline-flex min-h-11 items-center gap-4 border-b border-white/25 text-white transition-colors hover:border-brand-cyan hover:text-brand-cyan"
            >
              Explore what we build <span aria-hidden="true">↓</span>
            </a>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mt-6 text-[0.8rem] leading-[1.7] text-white/55"
          >
            No technical brief needed. Just walk us through how your day runs.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
