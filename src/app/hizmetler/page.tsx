import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { ServicesBento } from "@/components/sections/services-bento";
import { Reveal, RevealItem } from "@/components/shared/reveal";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Hizmetler",
  description:
    "Mimari danışmanlık, proje & tasarım, görselleştirme, altyapı ve özel mobilya üretimi.",
};

const process = [
  { step: "01", title: "Keşif & Analiz", text: "İhtiyaçlarınızı, mekânı ve bütçeyi birlikte netleştiriyoruz." },
  { step: "02", title: "Konsept & Tasarım", text: "Fonksiyon ve estetiği birleştiren özgün konseptler geliştiriyoruz." },
  { step: "03", title: "Görselleştirme", text: "Fotogerçekçi 3B render ile sonucu inşa edilmeden görüyorsunuz." },
  { step: "04", title: "Uygulama & Teslim", text: "Üretim ve uygulamayı titizlikle yönetip anahtar teslim ediyoruz." },
];

export default function HizmetlerPage() {
  return (
    <>
      <PageHero
        eyebrow="Ne Yapıyoruz"
        title="Hizmetlerimiz"
        description="Mimari tasarımdan kendi atölyemizde ürettiğimiz mobilyaya kadar; projenizin her aşamasında tek çatı altında yanınızdayız."
      />

      <ServicesBento />

      {/* Çalışma süreci */}
      <section className="bg-secondary/40 py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Sürecimiz</p>
          <h2 className="mt-4 max-w-xl font-serif text-4xl font-light leading-[1.05] tracking-tight md:text-5xl">
            Fikirden mekâna dört adım.
          </h2>

          <Reveal className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
            {process.map((item) => (
              <RevealItem key={item.step} className="bg-background p-8">
                <span className="font-serif text-sm text-accent">{item.step}</span>
                <h3 className="mt-6 font-serif text-2xl tracking-tight">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </RevealItem>
            ))}
          </Reveal>

          <p className="sr-only">{services.length} ana hizmet sunuyoruz.</p>
        </div>
      </section>
    </>
  );
}
