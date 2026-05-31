import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal, RevealItem } from "@/components/shared/reveal";
import { Parallax } from "@/components/shared/parallax";
import { about } from "@/lib/data";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: about.body,
};

const values = [
  { title: "Estetik", text: "Zamansız ve dengeli tasarım anlayışı." },
  { title: "Kalite", text: "Malzeme ve işçilikte ödün vermeyiz." },
  { title: "İşlevsellik", text: "Güzel olduğu kadar yaşanabilir mekânlar." },
  { title: "Sürdürülebilirlik", text: "Çevreye ve geleceğe duyarlı üretim." },
];

export default function HakkimizdaPage() {
  return (
    <>
      <PageHero
        eyebrow="Biz Kimiz"
        title="Hakkımızda"
        description={about.lead}
      />

      <section className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-muted">
          <Parallax offset={60} className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2000&auto=format&fit=crop"
              alt="Fetih Mimarlık"
              fill
              priority
              sizes="100vw"
              className="scale-125 object-cover"
            />
          </Parallax>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
        <Reveal className="grid gap-12 md:grid-cols-12 md:gap-16">
          <RevealItem className="text-xs uppercase tracking-[0.3em] text-muted-foreground md:col-span-3">
            Hikâyemiz
          </RevealItem>
          <RevealItem className="md:col-span-9">
            <p className="font-serif text-2xl font-light leading-snug tracking-tight text-balance md:text-4xl">
              {about.body}
            </p>
          </RevealItem>
        </Reveal>

        <Reveal className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
          {values.map((value) => (
            <RevealItem key={value.title} className="bg-background p-8">
              <h3 className="font-serif text-2xl tracking-tight">{value.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{value.text}</p>
            </RevealItem>
          ))}
        </Reveal>

        <Reveal className="mt-20 grid gap-8 sm:grid-cols-3" stagger={0.12}>
          {about.pillars.map((pillar) => (
            <RevealItem key={pillar.title} className="border-t border-border pt-6">
              <h3 className="font-serif text-xl">{pillar.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{pillar.description}</p>
            </RevealItem>
          ))}
        </Reveal>
      </section>
    </>
  );
}
