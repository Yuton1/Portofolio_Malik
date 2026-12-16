"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

type Phase = "idle" | "in" | "out";

const PixelTransitionContext = createContext<{
  navigate: (href: string) => void;
}>({
  navigate: () => {},
});

export function usePixelTransition() {
  return useContext(PixelTransitionContext);
}

const TOTAL_BLOCKS = 96; // 12 cols x 8 rows
const BLOCKS = Array.from({ length: TOTAL_BLOCKS }, (_, i) => ({
  id: i,
  delay: ((i * 37) % 19) * 0.014,
  color:
    i % 7 === 0 ? "#ff5a1f" : i % 3 === 0 ? "#141414" : "#1c1c1c",
}));

export function PixelTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const navTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const doneTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = () => {
    if (navTimerRef.current) clearTimeout(navTimerRef.current);
    if (doneTimerRef.current) clearTimeout(doneTimerRef.current);
  };

  const navigate = useCallback(
    (href: string) => {
      if (href === pathname || shouldReduceMotion) {
        router.push(href);
        return;
      }

      clearTimers();
      setPhase("in");

      navTimerRef.current = setTimeout(() => {
        router.push(href);
        // Fallback reveal if route resolves without pathname change
        doneTimerRef.current = setTimeout(() => {
          setPhase("out");
          doneTimerRef.current = setTimeout(() => setPhase("idle"), 450);
        }, 1200);
      }, 380);
    },
    [pathname, router, shouldReduceMotion]
  );

  useEffect(() => {
    if (phase !== "in") return;
    clearTimers();
    setPhase("out");
    doneTimerRef.current = setTimeout(() => setPhase("idle"), 450);
  }, [pathname]);

  useEffect(() => () => clearTimers(), []);

  return (
    <PixelTransitionContext.Provider value={{ navigate }}>
      {children}

      {phase !== "idle" && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[100] grid grid-cols-12 grid-rows-8"
        >
          {BLOCKS.map((block) => (
            <motion.div
              key={block.id}
              initial={{ opacity: phase === "in" ? 0 : 1 }}
              animate={{ opacity: phase === "in" ? 1 : 0 }}
              transition={{
                duration: 0.14,
                delay: block.delay,
                ease: "linear",
              }}
              style={{ backgroundColor: block.color }}
            />
          ))}
        </div>
      )}
    </PixelTransitionContext.Provider>
  );
}
