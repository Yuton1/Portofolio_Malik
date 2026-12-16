"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Github,
  Instagram,
  Layers,
  Lightbulb,
  Linkedin,
  Mail,
  PenTool,
  Rocket,
  ShieldCheck,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const STEPS = [
  {
    number: "01",
    title: "Idea",
    description: "We understand your goals.",
    icon: Lightbulb,
    position: "lg:left-[75%] lg:top-[225px]",
  },
  {
    number: "02",
    title: "UX",
    description: "We design the experience.",
    icon: Layers,
    position: "lg:left-[12%] lg:top-[385px]",
  },
  {
    number: "03",
    title: "UI",
    description: "We design the interface.",
    icon: PenTool,
    position: "lg:left-[71%] lg:top-[585px]",
  },
  {
    number: "04",
    title: "Development",
    description: "We build the product.",
    icon: Code2,
    position: "lg:left-[12%] lg:top-[765px]",
  },
  {
    number: "05",
    title: "SEO & Security",
    description: "Found on Google, fast and safe.",
    icon: ShieldCheck,
    position: "lg:left-[71%] lg:top-[955px]",
  },
  {
    number: "06",
    title: "Launch",
    description: "Live, and we stay with you.",
    icon: Rocket,
    position: "lg:left-[22%] lg:top-[1075px]",
  },
];

const SOCIALS = [
  { label: "Email", href: "mailto:mohahsanmalik1@gmail.com", icon: Mail },
  {
    label: "Instagram",
    href: "https://www.instagram.com/mex_aam?gwpx=Z2xzN213d3l4N294&utm_source=qr",
    icon: Instagram,
  },
  { label: "LinkedIn", href: "https://linkedin.com/", icon: Linkedin },
  { label: "GitHub", href: "https://github.com/", icon: Github },
];

// Single continuous path from y=0 (top of Process section) down to the ID card rail (y=1345)
const ROADMAP_PATH =
  "M 535 0 C 540 120, 740 155, 765 245 C 790 335, 310 340, 285 415 C 260 490, 410 545, 495 510 C 545 490, 520 420, 465 445 C 405 470, 455 570, 685 605 C 765 620, 310 690, 285 785 C 260 880, 745 890, 735 975 C 725 1060, 400 1055, 395 1105 C 390 1155, 490 1165, 500 1225 C 510 1310, 210 1370, 205 1290 C 200 1210, 385 1210, 390 1295 C 395 1355, 650 1350, 865 1345";

export function ProcessRoadmap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const tipRef = useRef<SVGCircleElement>(null);
  const glowRef = useRef<SVGCircleElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end 0.75"],
  });

  const pathLength = useTransform(
    scrollYProgress,
    [0, 1],
    [shouldReduceMotion ? 1 : 0, 1]
  );

  // Keep glowing circle locked to the leading tip of the SVG path
  useEffect(() => {
    const updateTip = (progress: number) => {
      const path = pathRef.current;
      const tip = tipRef.current;
      const glow = glowRef.current;
      if (!path || !tip || !glow) return;

      const total = path.getTotalLength();
      const point = path.getPointAtLength(total * Math.min(1, Math.max(0, progress)));
      tip.setAttribute("cx", String(point.x));
      tip.setAttribute("cy", String(point.y));
      glow.setAttribute("cx", String(point.x));
      glow.setAttribute("cy", String(point.y));
    };

    updateTip(shouldReduceMotion ? 1 : pathLength.get());
    const unsubscribe = pathLength.on("change", updateTip);
    return () => unsubscribe();
  }, [pathLength, shouldReduceMotion]);

  // 3D Grabbable ID Card spring physics
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const springX = useSpring(dragX, { stiffness: 220, damping: 16, mass: 0.9 });
  const springY = useSpring(dragY, { stiffness: 220, damping: 16, mass: 0.9 });

  const cardRotateZ = useTransform(springX, [-200, 200], [18, -18]);
  const cardRotateY = useTransform(springX, [-200, 200], [-22, 22]);
  const cardRotateX = useTransform(springY, [-150, 150], [18, -18]);
  const strapRotate = useTransform(springX, [-200, 200], [26, -26]);
  const strapScaleY = useTransform(springY, [-120, 180], [0.85, 1.35]);

  return (
    <div ref={containerRef} className="relative">
      {/* SINGLE CONTINUOUS SCROLL-DRAWN SVG OVERLAY (Desktop) */}
      <svg
        viewBox="0 0 1000 1820"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full lg:block"
      >
        <defs>
          <filter id="roadmap-tip-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <motion.path
          ref={pathRef}
          d={ROADMAP_PATH}
          stroke="#ff5a1f"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ pathLength }}
        />

        {/* Glowing tip circle */}
        <circle
          ref={glowRef}
          cx="535"
          cy="0"
          r="15"
          fill="#ff5a1f"
          fillOpacity="0.35"
          filter="url(#roadmap-tip-glow)"
        />
        <circle
          ref={tipRef}
          cx="535"
          cy="0"
          r="7"
          fill="#ff5a1f"
          filter="url(#roadmap-tip-glow)"
        />
      </svg>

      {/* PART 1: DARK GRID PROCESS ROADMAP */}
      <section
        className="relative overflow-hidden bg-[#0D0D0D] px-6 py-24 text-white md:px-10 lg:h-[1200px] lg:py-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      >
        <div className="relative mx-auto h-full max-w-7xl lg:pt-24">
          {/* Top-left header */}
          <div className="relative z-10 max-w-md">
            <p className="mb-4 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-[#ff5a1f]">
              <span className="h-2 w-2 rounded-full bg-[#ff5a1f]" />
              Process
            </p>

            <h2 className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
              From idea to launch, step by step.
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/60 sm:text-base">
              One developer from the first brief to launch day. Clear steps,
              no surprises.
            </p>

            <Link
              href="/about"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#ff5a1f] transition hover:text-[#ff7a49]"
            >
              See how I work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Desktop Positioned Steps */}
          <div className="hidden lg:block">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className={`absolute z-10 flex items-center gap-4 ${step.position}`}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-[#161616] text-[#ff5a1f] shadow-[0_0_24px_rgba(255,90,31,0.22)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="max-w-[230px]">
                    <span className="text-[11px] font-medium tabular-nums text-[#ff5a1f]">
                      {step.number}
                    </span>
                    <h3 className="text-lg font-semibold leading-tight text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/55">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile/Tablet Vertical Timeline */}
          <div className="mt-14 space-y-6 border-l-2 border-[#ff5a1f]/40 pl-6 lg:hidden">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="relative flex items-start gap-4">
                  <span className="absolute -left-[33px] top-2 h-3.5 w-3.5 rounded-full border-2 border-[#0D0D0D] bg-[#ff5a1f]" />
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#161616] text-[#ff5a1f]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-medium tabular-nums text-[#ff5a1f]">
                      {step.number}
                    </span>
                    <h3 className="text-base font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/60">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PART 2: INTRO + 3D GRABBABLE LANYARD ID CARD */}
      <section className="relative overflow-hidden bg-white px-6 py-20 text-[#1c1c1c] transition-colors duration-300 dark:bg-[#1c1c1c] dark:text-white md:px-10 lg:h-[620px] lg:py-0">
        <div className="mx-auto grid h-full max-w-7xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Left Bio */}
          <div className="lg:pt-28">
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 px-3.5 py-1.5 text-xs font-medium text-black/70 dark:border-white/15 dark:text-white/75">
              <span className="h-2 w-2 rounded-full bg-[#ff5a1f]" />
              Available for new projects
            </div>

            <h2 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Hello,
              <br />
              I&apos;m{" "}
              <span className="bg-[#ff5a1f]/15 px-2 text-[#ff5a1f]">
                Ahsan Malik
              </span>
            </h2>

            <p className="mt-4 text-lg font-medium text-black/75 dark:text-white/80">
              Web Developer &amp; Creative Designer
            </p>

            <p className="mt-4 max-w-xl text-sm leading-7 text-black/55 dark:text-white/60 sm:text-base">
              4+ years building modern websites, UI/UX systems, graphic design,
              and motion visuals. You work directly with me from the first idea
              to launch day.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2"
              >
                <span className="rounded-full bg-[#ff5a1f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#ff713d]">
                  Let&apos;s talk
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#ff5a1f] text-white transition-transform group-hover:scale-105 group-hover:bg-[#ff713d]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>

              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-sm font-medium text-black/70 transition hover:text-[#ff5a1f] dark:text-white/75"
              >
                More about me
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {SOCIALS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.label === "Email" ? undefined : "_blank"}
                    rel={
                      social.label === "Email"
                        ? undefined
                        : "noopener noreferrer"
                    }
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-black/60 transition hover:border-[#ff5a1f] hover:text-[#ff5a1f] dark:border-white/15 dark:text-white/60 dark:hover:border-[#ff5a1f] dark:hover:text-[#ff5a1f]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: 3D Grabbable Lanyard ID Card hanging directly from the roadmap rail */}
          <div className="relative flex flex-col items-center justify-start [perspective:1000px] lg:h-full lg:pt-[138px]">
            {/* Lanyard Strap + Metal Ring */}
            <motion.div
              style={{
                rotate: strapRotate,
                scaleY: strapScaleY,
                transformOrigin: "top center",
              }}
              aria-hidden="true"
              className="pointer-events-none relative z-30 flex flex-col items-center"
            >
              <div className="h-4 w-4 rounded-full border-2 border-neutral-400 bg-transparent" />
              <div className="-mt-1 flex h-24 w-9 items-center justify-center rounded-sm bg-[#111111] shadow-md">
                <Image
                  src="/images/logo_pp.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="h-5 w-5 object-contain opacity-90"
                />
              </div>
              <div className="-mt-0.5 h-5 w-4 rounded-b-full border-2 border-neutral-400" />
            </motion.div>

            {/* Draggable 3D ID Card */}
            <motion.div
              drag={!shouldReduceMotion}
              dragConstraints={{ left: -140, right: 140, top: -40, bottom: 120 }}
              dragElastic={0.35}
              onDrag={(_, info) => {
                dragX.set(info.offset.x);
                dragY.set(info.offset.y);
              }}
              onDragEnd={() => {
                dragX.set(0);
                dragY.set(0);
              }}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
              whileDrag={{ scale: 1.04 }}
              style={{
                rotateX: cardRotateX,
                rotateY: cardRotateY,
                rotateZ: cardRotateZ,
                transformStyle: "preserve-3d",
              }}
              className="relative z-30 -mt-2 w-[250px] cursor-grab select-none overflow-hidden rounded-2xl border border-black/10 bg-[#141414] shadow-[0_28px_60px_rgba(0,0,0,0.35)] active:cursor-grabbing dark:border-white/15 sm:w-[270px]"
            >
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-2.5 z-20 h-2 w-10 -translate-x-1/2 rounded-full bg-white/90 shadow-inner"
              />

              <div className="relative aspect-[3/4] w-full">
                <Image
                  src="/images/about/fotoabout.jpeg"
                  alt="Ahsan Malik ID Card"
                  fill
                  sizes="270px"
                  className="pointer-events-none object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-[#ff5a1f]/20"
                />

                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#ff5a1f]">
                    Creative Pass
                  </p>
                  <p className="mt-0.5 text-base font-semibold">Ahsan Malik</p>
                  <p className="text-xs text-white/65">
                    Grab &amp; drag card
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
