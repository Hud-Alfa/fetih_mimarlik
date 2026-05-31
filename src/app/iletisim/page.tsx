import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { ContactForm } from "@/components/sections/contact-form";
import { contact, whatsappLink } from "@/lib/data";

export const metadata: Metadata = {
  title: "İletişim",
  description: "Bize ulaşın — telefon, WhatsApp, e-posta ve adres bilgileri.",
};

export default function IletisimPage() {
  return (
    <>
      <PageHero
        eyebrow="Bize Ulaşın"
        title="İletişim"
        description="Projenizi konuşmak için bir mesaj uzaktayız. Aşağıdaki formu doldurun ya da doğrudan bize ulaşın."
      />

      <section className="mx-auto max-w-[1400px] px-6 pb-24 md:px-10 md:pb-32">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Sol: bilgiler */}
          <div className="flex flex-col gap-10">
            <div className="grid gap-8 sm:grid-cols-2">
              <InfoCard icon={<MapPin className="h-5 w-5" />} title="Adres">
                <a href={contact.mapLink} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                  {contact.address}
                </a>
              </InfoCard>
              <InfoCard icon={<Phone className="h-5 w-5" />} title="Telefon">
                <a href={`tel:${contact.phone}`} className="hover:text-accent">
                  {contact.phoneDisplay}
                </a>
              </InfoCard>
              <InfoCard icon={<MessageCircle className="h-5 w-5" />} title="WhatsApp">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                  {contact.whatsappDisplay}
                </a>
              </InfoCard>
              <InfoCard icon={<Mail className="h-5 w-5" />} title="E-posta">
                <a href={`mailto:${contact.email}`} className="hover:text-accent">
                  {contact.email}
                </a>
              </InfoCard>
            </div>

            <div className="border-t border-border pt-8">
              <div className="flex items-center gap-3 text-accent">
                <Clock className="h-5 w-5" />
                <h3 className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Çalışma Saatleri
                </h3>
              </div>
              <ul className="mt-5 space-y-3">
                {contact.hours.map((h) => (
                  <li key={h.day} className="flex justify-between border-b border-border/60 pb-3 text-sm">
                    <span className="text-muted-foreground">{h.day}</span>
                    <span>{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sağ: form */}
          <div className="rounded-2xl border border-border bg-card p-8 md:p-10">
            <h2 className="font-serif text-3xl tracking-tight">Mesaj Gönderin</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              En kısa sürede size geri dönüş yapacağız.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Harita */}
      <section className="px-6 pb-24 md:px-10 md:pb-32">
        <div className="mx-auto max-w-[1400px] overflow-hidden rounded-2xl border border-border">
          <iframe
            title="Fetih Mimarlık konumu"
            src={contact.mapEmbed}
            className="h-[360px] w-full md:h-[480px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}

function InfoCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center gap-3 text-accent">
        {icon}
        <h3 className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{title}</h3>
      </div>
      <p className="mt-3 text-base leading-relaxed text-foreground/90">{children}</p>
    </div>
  );
}
