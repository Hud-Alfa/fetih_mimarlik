"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";
import { Parallax } from "@/components/shared/parallax";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProjectsShowcase() {
  return (
    <section id="projeler" className="bg-secondary/40 py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Seçili İşler</p>
            <h2 className="mt-4 max-w-xl font-serif text-4xl font-light leading-[1.05] tracking-tight md:text-6xl">
              Mekâna dönüşen projeler.
            </h2>
          </div>
          <Link
            href="/projeler"
            className="inline-flex w-fit items-center gap-2 text-sm font-medium transition-colors hover:text-accent"
          >
            Tüm projeler
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.8, ease: EASE }}
              // Sütunlar arasında dikey ofset → dergi tarzı asimetri
              className={i % 2 === 1 ? "md:mt-20" : ""}
            >
              <Link href="/projeler" className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
                  <Parallax offset={40} className="absolute inset-0">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="scale-125 object-cover transition-transform duration-700 group-hover:scale-[1.35]"
                    />
                  </Parallax>
                  <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl tracking-tight md:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">{project.category}</p>
                  </div>
                  <span className="mt-1 text-sm text-muted-foreground">{project.year}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
