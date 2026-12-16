"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ClientMarquee } from "@/components/layout/ClientMarquee";

const footerLinks = [
  { label: "HOME", href: "/" },
  { label: "WORK", href: "/work" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT", href: "/contact" },
];

function LettersPullUp({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const letters = text.split("");

  return (
    <motion.span
      initial="rest"
      whileHover="hover"
      animate="rest"
      className={`inline-flex overflow-hidden ${className}`}
    >
      {letters.map((letter, index) => (
        <span
          key={`${letter}-${index}`}
          className="relative inline-block overflow-hidden"
        >
          {/* ORIGINAL LETTER */}
          <motion.span
            variants={{
              rest: { y: 0 },
              hover: {
                y: "-100%",
                transition: {
                  duration: 0.35,
                  ease: [0.22, 1, 0.36, 1],
                  delay: index * 0.025,
                },
              },
            }}
            className="block whitespace-pre"
          >
            {letter === " " ? "\u00A0" : letter}
          </motion.span>

          {/* ANIMATED LETTER */}
          <motion.span
            aria-hidden="true"
            variants={{
              rest: { y: "100%" },
              hover: {
                y: 0,
                transition: {
                  duration: 0.35,
                  ease: [0.22, 1, 0.36, 1],
                  delay: index * 0.025,
                },
              },
            }}
            className="absolute inset-0 block whitespace-pre"
          >
            {letter === " " ? "\u00A0" : letter}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

type Dot = {
  ox: number;
  oy: number;
  x: number;
  y: number;
};

function MalikGravityDots() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let rafId: number | null = null;
    let started = false;
    const pointer = { x: -9999, y: -9999, active: false };

    const buildDots = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Sample "MALIK" on an offscreen canvas to generate 8px dot origins
      const offscreen = document.createElement("canvas");
      offscreen.width = width;
      offscreen.height = height;
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) return;

      const fontSize = Math.min(width * 0.31, height * 0.92);
      offCtx.fillStyle = "#ffffff";
      offCtx.textAlign = "center";
      offCtx.textBaseline = "middle";
      offCtx.font = `700 ${fontSize}px sans-serif`;
      offCtx.fillText("MALIK", width / 2, height * 0.54);

      const imageData = offCtx.getImageData(0, 0, width, height).data;
      const spacing = 10;
      const nextDots: Dot[] = [];

      for (let y = 5; y < height; y += spacing) {
        for (let x = 5; x < width; x += spacing) {
          const alpha = imageData[(y * width + x) * 4 + 3];
          if (alpha > 128) {
            nextDots.push({ ox: x, oy: y, x, y });
          }
        }
      }

      dots = nextDots;
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const radius = width * 0.1;

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];

        // Pull back to origin at 3% per frame
        dot.x += (dot.ox - dot.x) * 0.03;
        dot.y += (dot.oy - dot.y) * 0.03;

        let proximity = 0;
        if (pointer.active) {
          const dx = dot.x - pointer.x;
          const dy = dot.y - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < radius && dist > 0.001) {
            const strength = (1 - dist / radius) * 0.03;
            dot.x += (dx / dist) * radius * strength;
            dot.y += (dy / dist) * radius * strength;
            proximity = 1 - dist / radius;
          }
        }

        // Interpolate from white (255,255,255) to #ff5a1f (255,90,31) near cursor
        const g = Math.round(255 - 165 * proximity);
        const b = Math.round(255 - 224 * proximity);
        ctx.fillStyle = `rgb(255, ${g}, ${b})`;

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      drawFrame();
      rafId = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (started || shouldReduceMotion) return;
      started = true;
      rafId = requestAnimationFrame(loop);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      startLoop();
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    buildDots();
    drawFrame();

    const observer = new ResizeObserver(() => {
      buildDots();
      if (!started) drawFrame();
    });
    observer.observe(container);

    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerenter", handlePointerMove);
    canvas.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      observer.disconnect();
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerenter", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [shouldReduceMotion]);

  return (
    <div
      ref={containerRef}
      className="relative h-[35vw] min-h-[180px] max-h-[520px] w-full overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        aria-label="MALIK"
        className="block h-full w-full cursor-crosshair"
      />
    </div>
  );
}

export function Footer() {
  return (
    <>
      <ClientMarquee />
      <footer
        className="
          overflow-hidden
          border-t border-black/10
          bg-white
          pt-8
          text-[#1c1c1c]
          transition-colors duration-300
          dark:border-white/10
          dark:bg-[#1c1c1c]
          dark:text-white
        "
      >
        {/* TOP FOOTER */}
        <div
          className="
            mx-auto flex max-w-[1400px]
            flex-col gap-5
            px-6 pb-8
            text-sm
            text-black/50
            transition-colors duration-300
            dark:text-white/50
            md:flex-row
            md:items-center
            md:justify-between
            md:px-10
          "
        >
          <p>© 2026 Ahsan Malik. All rights reserved.</p>

          {/* NAVIGATION */}
          <nav className="flex flex-wrap gap-5">
            {footerLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="
                  transition-colors duration-300
                  hover:text-[#ff5a1f]
                "
              >
                <LettersPullUp text={item.label} />
              </Link>
            ))}
          </nav>
        </div>

        {/* BIG TYPOGRAPHY - GRAVITY WELL DOT MATRIX */}
        <MalikGravityDots />
      </footer>
    </>
  );
}