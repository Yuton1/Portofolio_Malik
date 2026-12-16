
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ThemeToggle } from "./ThemeToggle";
import { usePixelTransition } from "./PixelTransition";
import Image from "next/image";

const navigation = [
  { label: "HOME", href: "/" },
  { label: "ABOUT", href: "/about" },
  { label: "PROJECT", href: "/work" },
  { label: "CONTACT", href: "/contact" },
];

function isActiveRoute(pathname: string, href: string) {
  if (href === "/") return pathname === "/";

  if (href === "/work") {
    return pathname === "/work" || pathname.startsWith("/project/");
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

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

function NavBridge() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 62"
      className="pointer-events-none -mx-4 h-[62px] w-10 shrink-0 fill-white dark:fill-[#1c1c1c]"
    >
      <path d="M 10.23 12.99 A 12 12 0 0 0 29.77 12.99 L 29.77 49.01 A 12 12 0 0 0 10.23 49.01 Z" />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { navigate } = usePixelTransition();

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    setIsMenuOpen(false);
    navigate(href);
  };

  const pillTransition = shouldReduceMotion
    ? { duration: 0 }
    : {
        type: "spring" as const,
        stiffness: 420,
        damping: 34,
        mass: 0.8,
      };

    const logoHover = shouldReduceMotion
    ? {}
    : {
        scale: 1.08,
        y: -3,
        rotate: -6,
      };

  return (
    <header className="fixed left-0 top-0 z-50 w-full px-4 pt-4 md:px-8 md:pt-6">
      {/* Desktop Connected-Pill Navbar */}
      <nav
        aria-label="Primary"
        className="relative mx-auto hidden w-fit items-center drop-shadow-xl md:flex"
      >
        {/* Pod 1: Logo */}
        <div className="relative flex h-[62px] w-[62px] items-center justify-center rounded-full bg-white dark:bg-[#1c1c1c]">
          <motion.div
            whileHover={logoHover}
            whileTap={{ scale: 0.94 }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 15,
            }}
            className="relative z-10 shrink-0"
          >
            <Link
              href="/"
              aria-label="Ahsan Malik homepage"
              onClick={(e) => handleNavClick(e, "/")}
              className="group relative flex h-11 w-11 items-center justify-center rounded-full outline-none"
            >
              <motion.span
                className="absolute inset-0 rounded-full bg-[#ff5a1f]/0 blur-xl"
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { backgroundColor: "rgba(255, 90, 31, 0.3)" }
                }
                transition={{ duration: 0.3 }}
              />

              <Image
                src="/images/logo_pp.svg"
                alt="Ahsan Malik Logo"
                width={42}
                height={42}
                priority
                className="relative z-10 h-9 w-9 object-contain transition-[filter] duration-300 group-hover:drop-shadow-[0_0_8px_rgba(255,90,31,0.35)]"
              />
            </Link>
          </motion.div>
        </div>

        <NavBridge />

        {/* Pod 2: Navigation Links */}
        <div className="relative z-10 flex h-[62px] items-center gap-1 rounded-full bg-white px-2 dark:bg-[#1c1c1c]">
          {navigation.map((item, idx) => {
            const active = isActiveRoute(pathname, item.href);

            return (
              <div key={item.href} className="flex items-center">
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="mx-0.5 h-4 w-px bg-black/10 dark:bg-white/10"
                  />
                )}
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`
                    relative isolate rounded-full
                    px-5 py-2.5 text-sm font-medium
                    transition-colors duration-200
                    ${
                      active
                        ? "text-black"
                        : "text-black/60 hover:text-black dark:text-white/75 dark:hover:text-white"
                    }
                  `}
                >
                  {active && (
                    <motion.span
                      layoutId="desktop-active-nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-[#ff5a1f]"
                      transition={pillTransition}
                    />
                  )}

                  <span className="relative z-10">
                    <LettersPullUp text={item.label} />
                  </span>
                </Link>
              </div>
            );
          })}
        </div>

        <NavBridge />

        {/* Pod 3: Theme Toggle */}
        <div className="relative z-10 flex h-[62px] items-center rounded-full bg-white px-2.5 dark:bg-[#1c1c1c]">
          <ThemeToggle />
        </div>

        <NavBridge />

        {/* Pod 4: CTA */}
        <div className="relative z-10 flex h-[62px] items-center rounded-full bg-white px-2 dark:bg-[#1c1c1c]">
          <Link
            href="/contact"
            onClick={(e) => handleNavClick(e, "/contact")}
            className="group flex items-center gap-1.5"
          >
            <span className="rounded-full bg-[#ff5a1f] px-5 py-2.5 text-sm font-semibold text-black transition-all duration-300 group-hover:bg-[#ff713d]">
              LET&apos;S TALK
            </span>
            <span className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#ff5a1f] text-sm font-semibold text-black transition-all duration-300 group-hover:scale-105 group-hover:bg-[#ff713d]">
              ↗
            </span>
          </Link>
        </div>
      </nav>

      {/* Mobile Top Bar */}
      <nav
        className="
          mx-auto flex h-[72px] max-w-[1440px] items-center
          justify-between rounded-full
          border border-black/5
          bg-white/95 px-5 shadow-xl
          backdrop-blur-xl transition-colors duration-300
          dark:border-white/5 dark:bg-[#1c1c1c]/95
          md:hidden
        "
      >
        <motion.div
          whileHover={logoHover}
          whileTap={{ scale: 0.94 }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 15,
          }}
          className="relative shrink-0"
        >
          <Link
            href="/"
            aria-label="Ahsan Malik homepage"
            onClick={(e) => handleNavClick(e, "/")}
            className="group relative flex h-11 w-11 items-center justify-center rounded-full outline-none"
          >
            <Image
              src="/images/logo_pp.svg"
              alt="Ahsan Malik Logo"
              width={42}
              height={42}
              priority
              className="relative z-10 h-10 w-10 object-contain"
            />
          </Link>
        </motion.div>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
            className="
              flex h-11 w-11 items-center justify-center
              rounded-full border border-black/10 bg-black/5
              text-[#1c1c1c] transition-all duration-300
              hover:bg-black/10
              dark:border-white/10 dark:bg-white/5
              dark:text-white dark:hover:bg-white/10
            "
          >
            <span className="text-xl">
              {isMenuOpen ? "×" : "☰"}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <motion.div
        initial={false}
        animate={
          isMenuOpen
            ? { opacity: 1, height: "auto", y: 0 }
            : { opacity: 0, height: 0, y: -8 }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.25, ease: [0.22, 1, 0.36, 1] }
        }
        aria-hidden={!isMenuOpen}
        className="
          mx-auto mt-3 max-w-[1440px] overflow-hidden
          rounded-[22px] border border-black/5
          bg-white shadow-xl
          dark:border-white/5 dark:bg-[#1c1c1c]
          md:hidden
        "
        style={{ pointerEvents: isMenuOpen ? "auto" : "none" }}
      >
        <div className="flex flex-col gap-2 p-5">
          {navigation.map((item) => {
            const active = isActiveRoute(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`
                  relative isolate rounded-xl
                  px-4 py-4 text-sm font-medium
                  transition-colors duration-200
                  ${
                    active
                      ? "text-black"
                      : "text-black/60 hover:text-black dark:text-white/75 dark:hover:text-white"
                  }
                `}
              >
                {active && (
                  <motion.span
                    layoutId="mobile-active-nav-pill"
                    className="absolute inset-0 -z-10 rounded-xl bg-[#ff5a1f]"
                    transition={pillTransition}
                  />
                )}

                <span className="relative z-10"> <LettersPullUp text={item.label} /> </span>
              </Link>
            );
          })}

          <Link
            href="/contact"
            tabIndex={isMenuOpen ? 0 : -1}
            onClick={(e) => handleNavClick(e, "/contact")}
            className="
              mt-3 rounded-full bg-[#ff5a1f]
              px-5 py-4 text-center text-sm font-semibold
              text-black transition-colors duration-300
              hover:bg-[#ff713d]
            "
          >
            LET&apos;S TALK ↗
          </Link>
        </div>
      </motion.div>
    </header>
  );
}
