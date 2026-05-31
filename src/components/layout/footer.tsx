import Link from "next/link";
import { Instagram, Linkedin, Facebook, Mail, Phone, MapPin } from "lucide-react";
import { contact, navLinks, services, site, whatsappLink } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-foreground text-background/80">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-24">
        {/* CTA satırı */}
        <div className="flex flex-col gap-8 border-b border-background/15 pb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-background/50">
              Bir projeniz mi var?
            </p>
            <h2 className="mt-4 max-w-2xl font-serif text-4xl font-light leading-[1.05] tracking-tight text-background md:text-6xl">
              Hayalinizdeki mekânı birlikte tasarlayalım.
            </h2>
          </div>
          <Link
            href="/iletisim"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-background px-7 py-4 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            İletişime Geç
          </Link>
        </div>

        {/* Bilgi sütunları */}
        <div className="grid gap-12 py-14 md:grid-cols-4 md:gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="font-serif text-xl font-semibold text-background">
              {site.shortName}
              <span className="text-accent">.</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-background/60">
              {site.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={contact.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid h-10 w-10 place-items-center rounded-full border border-background/20 transition-colors hover:border-accent hover:text-accent"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={contact.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid h-10 w-10 place-items-center rounded-full border border-background/20 transition-colors hover:border-accent hover:text-accent"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={contact.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="grid h-10 w-10 place-items-center rounded-full border border-background/20 transition-colors hover:border-accent hover:text-accent"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-background/50">Menü</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-background/50">Hizmetler</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <Link href="/hizmetler" className="transition-colors hover:text-accent">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-background/50">İletişim</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{contact.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <a href={`tel:${contact.phone}`} className="transition-colors hover:text-accent">
                  {contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <a
                  href={`mailto:${contact.email}`}
                  className="transition-colors hover:text-accent"
                >
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-accent transition-opacity hover:opacity-80"
                >
                  WhatsApp ile yazın →
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Alt bar */}
        <div className="flex flex-col gap-3 border-t border-background/15 pt-8 text-xs text-background/50 md:flex-row md:items-center md:justify-between">
          <p>
            © 2022 Fetih Mimarlık Mobilya. Tüm hakları saklıdır.
          </p>
          <p>
            Tasarım & Geliştirme — <span className="text-background/70">Yasir Hüdalfa Özdaş</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
