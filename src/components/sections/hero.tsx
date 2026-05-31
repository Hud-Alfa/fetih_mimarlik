"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  stagger,
  useScroll,
  useTransform,
} from "framer-motion";
import SplitType from "split-type";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import { hero } from "@/lib/data";
import { Magnetic } from "@/components/shared/magnetic";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Scroll-driven parallax: hero kaydırılırken arka plan ve içerik farklı hızlarda hareket eder
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.55, 0.8]);

  // Split-type + Framer Motion ile karakter bazlı başlık animasyonu
  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;

    const split = new SplitType(el, {
      types: "lines,chars",
      lineClass: "split-line",
    });

    const controls = animate(
      split.chars ?? [],
      { y: ["110%", "0%"] },
      {
        duration: 1.1,
        ease: EASE,
        delay: stagger(0.02, { startDelay: 0.35 }),
      }
    );

    return () => {
      controls.stop();
      split.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[100svh] w-full overflow-hidden bg-foreground text-background"
    >
      {/* Arka plan görseli — slow-pan (CSS) + parallax (scroll) */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0 z-0">
        <div className="animate-slow-pan relative h-full w-full">
          <Image
            src={hero.image}
            alt="Fetih Mimarlık — mimari iç mekân"
            fill
            priority
            quality={90}
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </motion.div>

      {/* Karartma + gradient katmanı (metin okunabilirliği için) */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 z-[1] bg-gradient-to-b from-black/40 via-black/30 to-black/70"
      />

      {/* İçerik */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-6 pb-24 md:px-10 md:pb-28"
      >
        {/* Eyebrow */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          className="mb-6 inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-background/80"
        >
          <span className="h-px w-10 bg-accent" />
          {hero.eyebrow}
        </motion.span>

        {/* Başlık — split-type ile satır/karakter animasyonu */}
        <h1
          ref={headingRef}
          className="max-w-5xl font-serif text-[clamp(2.75rem,9vw,7.5rem)] font-light leading-[0.95] tracking-tight text-balance"
        >
          {hero.titleLines.join(" ")}
        </h1>

        <div className="mt-10 flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.9 }}
            className="max-w-md text-base leading-relaxed text-background/85 md:text-lg"
          >
            {hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1.05 }}
            className="flex items-center gap-4"
          >
            <Magnetic strength={0.4}>
              <Link
                href="/projeler"
                className="group inline-flex items-center gap-2 rounded-full bg-background px-7 py-4 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                Projeleri Keşfet
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Magnetic>

            <Magnetic strength={0.3}>
              <Link
                href="/iletisim"
                className="inline-flex items-center gap-2 rounded-full border border-background/40 px-7 py-4 text-sm font-medium text-background transition-colors hover:border-background"
              >
                Bize Ulaşın
              </Link>
            </Magnetic>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll ipucu */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        style={{ opacity: contentOpacity }}
        className="pointer-events-none absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-background/70"
        >
          <span className="text-[10px] uppercase tracking-[0.25em]">Kaydır</span>
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
