"use client";

import { useRef, type PropsWithChildren } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type MagneticProps = PropsWithChildren<{
  /** Çekim gücü (0-1). Yüksek = daha belirgin manyetik etki. */
  strength?: number;
  className?: string;
}>;

/**
 * Manyetik çekim sarmalayıcısı.
 * Fare elemana yaklaştıkça içerik imlece doğru kayar, ayrılınca yumuşakça döner.
 */
export function Magnetic({ children, strength = 0.35, className }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
    >
      {children}
    </motion.div>
  );
}
