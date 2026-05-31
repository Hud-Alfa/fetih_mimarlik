"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import type { PropsWithChildren } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Rota değişiminde içeriğe yumuşak giriş animasyonu uygular.
 * App Router'da `usePathname` anahtarı sayesinde her gezinmede yeniden tetiklenir.
 */
export function PageTransition({ children }: PropsWithChildren) {
  const pathname = usePathname();

  return (
    <motion.main
      key={pathname}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="min-h-dvh"
    >
      {children}
    </motion.main>
  );
}
