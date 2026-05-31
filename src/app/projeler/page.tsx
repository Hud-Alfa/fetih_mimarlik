import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal, RevealItem } from "@/components/shared/reveal";
import { Parallax } from "@/components/shared/parallax";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projeler",
  description: "Konut, ofis ve ticari alanlarda hayata geçirdiğimiz seçili projeler.",
};

export default function ProjelerPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolyo"
        title="Projeler"
        description="Her biri kendi hikâyesini anlatan, zamansız ve işlevsel mekânlar."
      />

      <section className="mx-auto max-w-[1400px] px-6 pb-28 md:px-10 md:pb-40">
        <Reveal className="grid gap-x-8 gap-y-12 md:grid-cols-2" stagger={0.12}>
          {projects.map((project, i) => (
            <RevealItem key={project.id} className={i % 2 === 1 ? "md:mt-20" : ""}>
              <div className="group">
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
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-2xl tracking-tight md:text-3xl">
                      {project.title}
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">{project.category}</p>
                  </div>
                  <span className="mt-1 text-sm text-muted-foreground">{project.year}</span>
                </div>
              </div>
            </RevealItem>
          ))}
        </Reveal>
      </section>
    </>
  );
}
