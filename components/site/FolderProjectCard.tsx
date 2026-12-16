"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export type FolderProject = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  category: string | null;
  year: number | null;
  images: string[];
};

const FOLDER_MASK_URL = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'><path fill='black' d='M0 10 Q0 0 6 0 L40 0 C46 0 48 16 56 16 L94 16 Q100 16 100 26 L100 90 Q100 100 94 100 L6 100 Q0 100 0 90 Z'/></svg>"
)}")`;

const CARD_SLOTS = [
  {
    key: "left",
    className:
      "left-2 top-3 z-10 w-[48%] -rotate-[8deg] translate-y-4 group-hover:-translate-x-3 group-hover:-translate-y-4 group-hover:-rotate-[13deg]",
  },
  {
    key: "center",
    className:
      "left-1/2 top-0 z-20 w-[52%] -translate-x-1/2 translate-y-2 group-hover:-translate-y-6 group-hover:scale-[1.03]",
  },
  {
    key: "right",
    className:
      "right-2 top-3 z-10 w-[48%] rotate-[8deg] translate-y-4 group-hover:translate-x-3 group-hover:-translate-y-4 group-hover:rotate-[13deg]",
  },
];

export function FolderProjectCard({
  project,
  priority = false,
}: {
  project: FolderProject;
  priority?: boolean;
}) {
  const previewImages = [0, 1, 2].map(
    (idx) => project.images[idx] ?? project.images[0] ?? null
  );

  return (
    <Link
      href={`/project/${project.slug}`}
      className="group relative block overflow-hidden rounded-3xl bg-[#f5f5f5] p-6 pt-10 transition-colors duration-300 dark:bg-[#242424] sm:p-10 sm:pt-14"
    >
      <div className="relative mx-auto max-w-[460px] pt-16 sm:pt-20">
        {/* Back Folder Plate */}
        <div
          aria-hidden="true"
          className="absolute inset-x-4 bottom-2 top-12 rounded-2xl bg-black/[0.06] dark:bg-white/[0.06]"
        />

        {/* 3 Fanned Preview Image Cards */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-44 sm:h-52"
        >
          {CARD_SLOTS.map((slot, idx) => {
            const src = previewImages[idx];
            return (
              <div
                key={slot.key}
                className={`absolute aspect-[4/3] overflow-hidden rounded-2xl border-[3px] border-white bg-neutral-200 shadow-lg transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dark:border-neutral-800 dark:bg-neutral-800 ${slot.className}`}
              >
                {src ? (
                  <img
                    src={src}
                    alt=""
                    loading={priority ? "eager" : "lazy"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-[10px] text-black/30 dark:text-white/30">
                    No preview
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Frosted-Glass Folder Front Flap */}
        <div
          style={{
            maskImage: FOLDER_MASK_URL,
            WebkitMaskImage: FOLDER_MASK_URL,
            maskSize: "100% 100%",
            WebkitMaskSize: "100% 100%",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
          }}
          className="relative z-30 flex min-h-[210px] flex-col justify-between bg-white/70 p-6 backdrop-blur-2xl transition-colors duration-300 dark:bg-[#1c1c1c]/75 sm:min-h-[235px] sm:p-7"
        >
          {/* Subtle top highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/40 to-transparent dark:from-white/10"
          />

          <div className="relative z-10 max-w-[56%]">
            <h3 className="truncate text-lg font-semibold tracking-tight text-[#1c1c1c] dark:text-white sm:text-xl">
              {project.title}
            </h3>

            <p className="mt-1 line-clamp-1 text-xs text-black/55 dark:text-white/60 sm:text-sm">
              {project.category ?? project.description ?? "Portfolio Project"}
            </p>
          </div>

          <div className="relative z-10 mt-14 flex items-end justify-between sm:mt-16">
            <span className="text-xs font-medium text-black/50 dark:text-white/50">
              {project.year ?? ""}
            </span>

            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1c1c1c] text-white transition-transform duration-300 group-hover:scale-105 dark:bg-white dark:text-[#1c1c1c]">
              <ArrowRight className="h-4 w-4 transition-all duration-300 group-hover:hidden" />
              <ArrowUpRight className="hidden h-4 w-4 transition-all duration-300 group-hover:block" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
