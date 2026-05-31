"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { navLinks, site } from "@/lib/data";
import { Magnetic } from "@/components/shared/magnetic";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const isHome = pathname === "/";
  // Sadece ana sayfada ve scroll edilmemişken header koyu hero üzerinde transparan durur.
  const transparent = isHome && !scrolled;

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  // Menü açıkken arka plan kaydırmasını kilitle
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
          transparent
            ? "border-b border-transparent bg-transparent"
            : "border-b border-border/60 bg-background/70 backdrop-blur-xl"
        )}
      >
        <nav className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-6 md:px-10">
          <Magnetic strength={0.4}>
            <Link
              href="/"
              className={cn(
                "font-serif text-lg font-semibold tracking-tight transition-colors",
                transparent ? "text-background" : "text-foreground"
              )}
            >
              {site.shortName}
              <span className="text-accent">.</span>
            </Link>
          </Magnetic>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Magnetic strength={0.25}>
                  <Link
                    href={link.href}
                    className={cn(
                      "group relative px-4 py-2 text-sm transition-colors",
                      transparent
                        ? "text-background/80 hover:text-background"
                        : "text-foreground/80 hover:text-foreground"
                    )}
                  >
                    {link.label}
                    <span className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100" />
                  </Link>
                </Magnetic>
              </li>
            ))}
          </ul>

          <button
            type="button"
            aria-label="Menüyü aç"
            onClick={() => setOpen(true)}
            className={cn(
              "transition-colors md:hidden",
              transparent ? "text-background" : "text-foreground"
            )}
          >
            <Menu className="h-6 w-6" />
          </button>
        </nav>
      </motion.header>

      {/* Mobil tam ekran menü */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="fixed inset-0 z-[60] flex flex-col bg-background md:hidden"
          >
            <div className="flex h-20 items-center justify-between px-6">
              <span className="font-serif text-lg font-semibold">{site.shortName}</span>
              <button type="button" aria-label="Menüyü kapat" onClick={() => setOpen(false)}>
                <X className="h-6 w-6" />
              </button>
            </div>
            <ul className="flex flex-1 flex-col justify-center gap-2 px-6">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.1 + i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-2 font-serif text-4xl tracking-tight"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
