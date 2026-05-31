import Image from "next/image";
import Link from "next/link";
import { Reveal, RevealItem } from "@/components/shared/reveal";
import { Parallax } from "@/components/shared/parallax";
import { about } from "@/lib/data";

const stats = [
  { value: "12+", label: "Yıllık Deneyim" },
  { value: "250+", label: "Tamamlanan Proje" },
  { value: "100%", label: "Müşteri Memnuniyeti" },
];

export function AboutSection() {
  return (
    <section id="hakkimizda" className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
      <Reveal className="grid gap-12 md:grid-cols-12 md:gap-16">
        <RevealItem className="text-xs uppercase tracking-[0.3em] text-muted-foreground md:col-span-3">
          {about.heading}
        </RevealItem>
        <RevealItem className="md:col-span-9">
          <h2 className="font-serif text-2xl font-light leading-snug tracking-tight text-balance md:text-4xl">
            {about.body}
          </h2>
          <Link
            href="/hakkimizda"
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-accent"
          >
            Daha fazlası →
          </Link>
        </RevealItem>
      </Reveal>

      {/* Görsel + istatistikler */}
      <div className="mt-20 grid gap-8 md:grid-cols-12 md:gap-12">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted md:col-span-7">
          <Parallax offset={50} className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1600&auto=format&fit=crop"
              alt="Fetih Mimarlık atölye"
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className="scale-125 object-cover"
            />
          </Parallax>
        </div>

        <div className="flex flex-col justify-between gap-10 md:col-span-5">
          <Reveal className="grid grid-cols-1 gap-8 sm:grid-cols-3 md:grid-cols-1" stagger={0.12}>
            {about.pillars.map((pillar) => (
              <RevealItem key={pillar.title} className="border-t border-border pt-5">
                <h3 className="font-serif text-xl">{pillar.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{pillar.description}</p>
              </RevealItem>
            ))}
          </Reveal>

          <div className="grid grid-cols-3 gap-4 border-t border-border pt-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-serif text-3xl text-accent md:text-4xl">{stat.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
