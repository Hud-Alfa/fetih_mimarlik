"use client";

import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

/** Alt sayfalar için sabit header'ı temizleyen, animasyonlu sayfa başlığı. */
export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="mx-auto max-w-[1400px] px-6 pb-12 pt-36 md:px-10 md:pb-20 md:pt-48">
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground"
      >
        <span className="h-px w-10 bg-accent" />
        {eyebrow}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE, delay: 0.08 }}
        className="mt-6 max-w-4xl font-serif text-5xl font-light leading-[0.98] tracking-tight text-balance md:text-7xl"
      >
        {title}
      </motion.h1>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.16 }}
          className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          {description}
        </motion.p>
      )}
    </section>
  );
}
