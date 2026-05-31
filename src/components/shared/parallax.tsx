"use client";

import { useRef, type PropsWithChildren } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

type ParallaxProps = PropsWithChildren<{
  /** Parallax mesafesi (px). Pozitif = aşağı, negatif = yukarı kayar. */
  offset?: number;
  className?: string;
}>;

/**
 * Kaydırma hızından farklı hareket eden parallax sarmalayıcı.
 * Eleman viewport'tan geçerken `offset` kadar dikeyde ötelenir → derinlik hissi.
 */
export function Parallax({ children, offset = 80, className }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="relative h-full w-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
