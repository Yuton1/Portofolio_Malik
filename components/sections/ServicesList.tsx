"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type ServiceItem = {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  previewLabel: string;
  previewAccent: string;
};

const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Graphic Design",
    subtitle: "Visual communication & print",
    description:
      "Posters, social media content, banners, promotional materials, and other visual communication assets.",
    tags: ["Posters", "Banners", "Campaigns"],
    previewLabel: "Visual Craft",
    previewAccent: "#ff5a1f",
  },
  {
    number: "02",
    title: "Branding",
    subtitle: "Identity & brand systems",
    description:
      "Visual identities and brand assets designed to create a consistent and recognizable presence.",
    tags: ["Logo", "Guidelines", "Brand Kit"],
    previewLabel: "Brand Identity",
    previewAccent: "#d9f93d",
  },
  {
    number: "03",
    title: "Social Media Design",
    subtitle: "Content & digital campaigns",
    description:
      "Engaging visual content for Instagram, Facebook, YouTube, and other digital platforms.",
    tags: ["Instagram", "YouTube", "Motion"],
    previewLabel: "Social Content",
    previewAccent: "#ff5a1f",
  },
  {
    number: "04",
    title: "UI / UX Design",
    subtitle: "Interfaces & web experiences",
    description:
      "Clean and intuitive interfaces focused on usability, hierarchy, and a strong visual experience.",
    tags: ["UI Design", "Wireframes", "Web"],
    previewLabel: "Digital Product",
    previewAccent: "#d9f93d",
  },
];

function ServiceRow({ item }: { item: ServiceItem }) {
  const [hovered, setHovered] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [shift, setShift] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Normalized -1..1 from center for subtle card shift
    const nx = (x / rect.width - 0.5) * 2;
    const ny = (y / rect.height - 0.5) * 2;

    setCursor({ x, y });
    setShift({ x: nx * 18, y: ny * 8 });
  };

  return (
    <Link
      href="/services"
      onMouseEnter={(e) => {
        setHovered(true);
        handleMouseMove(e);
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setHovered(false);
        setShift({ x: 0, y: 0 });
      }}
      className="group relative grid items-center gap-6 border-b border-black/10 py-8 transition-colors dark:border-white/10 md:grid-cols-[72px_1.05fr_1fr_auto] md:gap-8 md:py-10"
    >
      {/* Number */}
      <span className="text-xs font-medium tabular-nums text-black/40 dark:text-white/40">
        {item.number}
      </span>

      {/* Title & Subtitle */}
      <div className="relative z-10 transition-transform duration-300 group-hover:translate-x-2">
        <h3 className="text-3xl font-semibold tracking-tight text-black/35 transition-colors duration-300 group-hover:text-[#1c1c1c] dark:text-white/35 dark:group-hover:text-white md:text-4xl">
          {item.title}
        </h3>
        <p className="mt-1.5 text-xs text-black/45 dark:text-white/45 sm:text-sm">
          {item.subtitle}
        </p>
      </div>

      {/* Center Preview Card (slides up from bottom and shifts slightly with cursor) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[44%] z-20 hidden w-56 -translate-x-1/2 items-end justify-center overflow-hidden lg:flex"
      >
        <div
          style={{
            transform: `translate3d(${shift.x}px, ${
              hovered ? shift.y : 120
            }px, 0)`,
          }}
          className="flex h-28 w-44 flex-col justify-between rounded-t-xl border border-b-0 border-white/15 bg-[#121212] p-3.5 shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-[0.18em] text-white/45">
              {item.number}
            </span>
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: item.previewAccent }}
            />
          </div>

          <div className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2">
            <p className="text-xs font-medium text-white">
              {item.previewLabel}
            </p>
            <p className="mt-0.5 text-[10px] text-white/45">{item.title}</p>
          </div>
        </div>
      </div>

      {/* Description & Tags */}
      <div className="relative z-10">
        <p className="max-w-md text-sm leading-6 text-black/60 dark:text-white/60">
          {item.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-black/[0.05] px-3 py-1 text-xs text-black/60 dark:bg-white/[0.08] dark:text-white/60"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Right Arrow Button (rotates smoothly from → to ↗) */}
      <div className="relative z-10 hidden md:flex">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 text-[#1c1c1c] transition-colors duration-300 group-hover:border-transparent group-hover:bg-[#1c1c1c] group-hover:text-white dark:border-white/15 dark:text-white dark:group-hover:bg-white dark:group-hover:text-[#1c1c1c]">
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-45" />
        </span>
      </div>

      {/* Cursor-Following "View" Circle (unclipped, cursor remains visible) */}
      <span
        aria-hidden="true"
        style={{
          left: cursor.x,
          top: cursor.y,
        }}
        className={`pointer-events-none absolute z-30 hidden h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#d9f93d] text-xs font-semibold text-[#1c1c1c] shadow-lg transition-opacity duration-200 md:flex ${
          hovered ? "scale-100 opacity-100" : "scale-75 opacity-0"
        }`}
      >
        View
      </span>
    </Link>
  );
}

export function ServicesList() {
  return (
    <div className="border-t border-black/10 dark:border-white/10">
      {SERVICES.map((item) => (
        <ServiceRow key={item.number} item={item} />
      ))}
    </div>
  );
}
