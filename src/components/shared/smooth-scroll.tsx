"use client";

import { ReactLenis } from "lenis/react";
import type { PropsWithChildren } from "react";

/**
 * Lenis tabanlı pürüzsüz kaydırma sağlayıcısı.
 * `root` modunda window scroll'u yönetir; böylece Framer Motion'ın
 * `useScroll` hook'u ve scroll-trigger animasyonları sorunsuz çalışır.
 */
export function SmoothScroll({ children }: PropsWithChildren) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      }}
    >
      {children}
    </ReactLenis>
  );
}
