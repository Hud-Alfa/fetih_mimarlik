"use client";

import { type PropsWithChildren } from "react";
import { motion, type Variants } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

type Direction = "up" | "down" | "left" | "right" | "none";

const offset: Record<Direction, { x?: number; y?: number }> = {
  up: { y: 40 },
  down: { y: -40 },
  left: { x: 40 },
  right: { x: -40 },
  none: {},
};

type RevealProps = PropsWithChildren<{
  delay?: number;
  /** Çocukları sırayla (stagger) açma süresi. */
  stagger?: number;
  once?: boolean;
  className?: string;
}>;

/**
 * Scroll-triggered konteyner. Görünür alana girince doğrudan çocukları olan
 * `RevealItem`'ları sırayla (stagger) fade-up ile açar.
 *
 * Kullanım:
 *   <Reveal className="grid ...">
 *     <RevealItem className="md:col-span-3">...</RevealItem>
 *   </Reveal>
 */
export function Reveal({
  children,
  delay = 0,
  stagger = 0.12,
  once = true,
  className,
}: RevealProps) {
  const container: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };

  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-10% 0px -10% 0px" }}
    >
      {children}
    </motion.div>
  );
}

type RevealItemProps = PropsWithChildren<{
  direction?: Direction;
  duration?: number;
  className?: string;
}>;

/** Reveal konteyneri içindeki tekil animasyon öğesi. Düzen sınıflarını (grid col-span vb.) buraya verin. */
export function RevealItem({
  children,
  direction = "up",
  duration = 0.8,
  className,
}: RevealItemProps) {
  const item: Variants = {
    hidden: { opacity: 0, ...offset[direction] },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration, ease: EASE },
    },
  };

  return (
    <motion.div className={className} variants={item}>
      {children}
    </motion.div>
  );
}
