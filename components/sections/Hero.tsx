"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

const SHUFFLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

function ShuffleText({
  text,
  delay = 300,
  speed = 28,
}: {
  text: string;
  delay?: number;
  speed?: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplay(text);
      return;
    }

    let frame = 0;
    let intervalId: ReturnType<typeof setInterval> | null = null;
    const step = Math.max(0.35, text.length / 26);

    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        frame += step;
        const lockedCount = Math.floor(frame);

        setDisplay(
          text
            .split("")
            .map((char, idx) => {
              if (char === " ") return " ";
              if (idx < lockedCount) return char;
              return SHUFFLE_CHARS[
                Math.floor(Math.random() * SHUFFLE_CHARS.length)
              ];
            })
            .join("")
        );

        if (lockedCount >= text.length && intervalId) {
          clearInterval(intervalId);
          setDisplay(text);
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, delay, speed, shouldReduceMotion]);

  return <>{display}</>;
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", shouldReduceMotion ? "0%" : "18%"]
  );
  const objectY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", shouldReduceMotion ? "0%" : "-10%"]
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-end overflow-hidden px-6 pb-10 pt-32 md:px-10 md:pb-12"
    >
      {/* Background Layer dengan Intro Zoom-out */}
      <motion.div
        style={{ y: bgY }}
        initial={shouldReduceMotion ? false : { scale: 1.25, opacity: 0 }}
        animate={{ scale: 1.1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src="/images/dashboard/Background Section Hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Foreground Object Layer dengan Intro Slide-up */}
      <motion.div
        style={{ y: objectY }}
        initial={shouldReduceMotion ? false : { y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-24 top-6 z-[1]"
      >
        <Image
          src="/images/dashboard/Section Hero Object.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-bottom"
        />
      </motion.div>

      {/* Bottom Readability Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-72 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
      />

      {/* Bottom Left Name & Bottom Right Copy */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col justify-between gap-8 md:flex-row md:items-end">
        <h1 className="text-4xl leading-none tracking-tight text-white sm:text-5xl lg:text-6xl">
          <span className="font-light">
            <ShuffleText text="AHSAN" delay={300} />
          </span>{" "}
          <span className="font-bold">
            <ShuffleText text="MALIK" delay={450} />
          </span>
        </h1>

        <div className="max-w-lg md:text-right">
          <p className="text-2xl leading-[1.15] tracking-tight text-white sm:text-3xl lg:text-[2.25rem]">
            <span className="font-bold">
              <ShuffleText text="I turn ideas" delay={350} />
            </span>{" "}
            <span className="font-light">
              <ShuffleText
                text="into meaningful visual experiences."
                delay={500}
              />
            </span>
          </p>

          <p className="mt-4 text-xs leading-relaxed text-white/75 sm:text-sm">
            <ShuffleText
              text="Multidisciplinary Designer specializing in Graphic Design, Motion Design, UI/UX, and Web Development."
              delay={650}
              speed={20}
            />
          </p>
        </div>
      </div>
    </section>
  );
}