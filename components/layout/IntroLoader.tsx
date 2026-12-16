"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export function IntroLoader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Mengunci scroll selama intro berlangsung (2 detik)
    document.body.style.overflow = "hidden";

    const timer = setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = "";
    }, 2000);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] flex overflow-hidden"
    >
      {/* 6 Kotak Persegi Panjang Vertikal */}
      {Array.from({ length: 6 }).map((_, index) => (
        <motion.div
          key={index}
          initial={{ y: "0%" }}
          animate={{ y: "-100%" }}
          transition={{
            delay: 1.15 + index * 0.06,
            duration: 0.55,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="h-full flex-1 bg-[#1D1C1C]"
        />
      ))}

      {/* Logo Pop Up & Pop Close */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: [0, 1.12, 1, 0],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          duration: 1.15,
          times: [0, 0.35, 0.72, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <Image
          src="/images/logo_pp.svg"
          alt="Logo"
          width={140}
          height={140}
          priority
          className="h-auto w-24 md:w-32"
        />
      </motion.div>
    </div>
  );
}