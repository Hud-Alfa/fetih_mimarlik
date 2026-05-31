"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { services } from "@/lib/data";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

// Asimetrik Bento düzeni — servis sırasına göre küratörlü span sınıfları
const layout = [
  "md:col-span-3 md:row-span-2", // Mimari Danışmanlık (büyük, görselli)
  "md:col-span-3",
  "md:col-span-3",
  "md:col-span-2",
  "md:col-span-4",
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export function ServicesBento() {
  return (
    <section id="hizmetler" className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
      <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Hizmetlerimiz</p>
          <h2 className="mt-4 max-w-xl font-serif text-4xl font-light leading-[1.05] tracking-tight md:text-6xl">
            Tek çatı altında uçtan uca çözüm.
          </h2>
        </div>
        <Link
          href="/hizmetler"
          className="inline-flex w-fit items-center gap-2 text-sm font-medium transition-colors hover:text-accent"
        >
          Tüm hizmetler
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ staggerChildren: 0.1 }}
        className="grid auto-rows-[minmax(170px,1fr)] grid-cols-1 gap-4 md:grid-cols-6"
      >
        {services.map((service, i) => {
          const isFeature = i === 0;
          return (
            <motion.div
              key={service.id}
              variants={cardVariants}
              className={cn(
                "group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border p-6 md:p-8",
                isFeature ? "text-background" : "bg-card",
                layout[i] ?? "md:col-span-2"
              )}
            >
              {isFeature && (
                <>
                  <Image
                    src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop"
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />
                </>
              )}

              <div className="relative flex items-start justify-between">
                <span
                  className={cn(
                    "font-serif text-sm",
                    isFeature ? "text-background/70" : "text-muted-foreground"
                  )}
                >
                  0{i + 1}
                </span>
                <ArrowUpRight
                  className={cn(
                    "h-5 w-5 -translate-y-1 translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100",
                    isFeature ? "text-background" : "text-accent"
                  )}
                />
              </div>

              <div className="relative mt-10">
                <h3
                  className={cn(
                    "font-serif text-2xl leading-tight tracking-tight md:text-3xl",
                    isFeature && "text-3xl md:text-4xl"
                  )}
                >
                  {service.title}
                </h3>
                <p
                  className={cn(
                    "mt-3 max-w-md text-sm leading-relaxed",
                    isFeature ? "text-background/80" : "text-muted-foreground"
                  )}
                >
                  {service.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
