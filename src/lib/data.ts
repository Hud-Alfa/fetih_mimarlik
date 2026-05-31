/**
 * Tek kaynak (single source of truth) — site içeriği.
 * İçerik fetihmimarlik.com analizinden derlenmiştir.
 * İletişim bilgileri PLACEHOLDER'dır; gerçek verilerle güncellenmelidir.
 */

export const site = {
  name: "Fetih Mimarlık & Mobilya",
  shortName: "Fetih Mimarlık",
  tagline: "Hayallerinizdeki Evi Yaratıyoruz",
  description:
    "Mimari tasarım, iç mekân uygulamaları ve mobilya üretimini tek çatı altında toplayan entegre bir mimarlık ofisi.",
  url: "https://www.fetihmimarlik.com",
} as const;

export const navLinks = [
  { label: "Ana Sayfa", href: "/" },
  { label: "Projeler", href: "/projeler" },
  { label: "Hizmetler", href: "/hizmetler" },
  { label: "Hakkımızda", href: "/hakkimizda" },
  { label: "İletişim", href: "/iletisim" },
] as const;

export const about = {
  heading: "Hakkımızda",
  lead: "Fetih Mimarlık & Mobilya",
  body: "Mimari tasarım, iç mekân uygulamaları ve mobilya üretimini tek çatı altında toplayan entegre bir yapıdır. Uzman ekibimizle konut, ofis ve ticari alanlarda projelendirme, görselleştirme, uygulama ve danışmanlık hizmetleri sunuyoruz. Kendi atölyemizde ürettiğimiz özel tasarım mobilyalar ve titizlikle yürüttüğümüz uygulama süreçleriyle, estetik, kalite ve işlevselliği bir araya getiriyoruz. Amacımız, müşterilerimizin yaşam tarzını yansıtan, zamansız ve sürdürülebilir mekânlar yaratmaktır.",
  pillars: [
    { title: "Profesyonel Ekip", description: "Alanında uzman mimar ve tasarımcılar." },
    { title: "Kusursuz Teslimat", description: "Söz verilen zamanda, beklentinin ötesinde." },
    { title: "Sürdürülebilir Sorumluluk", description: "Çevreye ve geleceğe duyarlı malzeme seçimi." },
  ],
} as const;

export type Service = {
  id: string;
  title: string;
  description: string;
  /** Bento grid'de kapladığı alan */
  span: "sm" | "md" | "lg";
};

export const services: Service[] = [
  {
    id: "mimari-danismanlik",
    title: "Mimari Danışmanlık",
    description:
      "Konseptten ruhsata kadar her aşamada uzman danışmanlık; doğru kararları en başta alın.",
    span: "lg",
  },
  {
    id: "proje-tasarim",
    title: "Proje & Tasarım",
    description: "İhtiyaçlarınıza özel, işlevsel ve estetik mimari projeler.",
    span: "md",
  },
  {
    id: "gorsellestirme",
    title: "Görselleştirme",
    description: "Fotogerçekçi 3B render ile mekânınızı inşa edilmeden görün.",
    span: "sm",
  },
  {
    id: "altyapi",
    title: "Altyapı",
    description: "Mekanik, elektrik ve tesisat çözümleriyle sağlam bir temel.",
    span: "sm",
  },
  {
    id: "mobilya",
    title: "Mobilya",
    description:
      "Kendi atölyemizde üretilen, ölçüye özel tasarım mobilyalar; mutfak, gardrop, giyinme ve çocuk odaları.",
    span: "md",
  },
];

export type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  image: string;
};

export const projects: Project[] = [
  {
    id: "loft-residence",
    title: "Loft Residence",
    category: "Konut / İç Mimari",
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "atelier-kitchen",
    title: "Atelier Mutfak",
    category: "Mobilya / Üretim",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "monolith-office",
    title: "Monolith Ofis",
    category: "Ticari / Tasarım",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "serene-bedroom",
    title: "Serene Yatak Odası",
    category: "Konut / Mobilya",
    year: "2023",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600&auto=format&fit=crop",
  },
];

export const hero = {
  // Yüksek çözünürlüklü mimari görsel (Unsplash). Kendi görselinizle değiştirin: /images/hero.jpg
  image:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2400&auto=format&fit=crop",
  eyebrow: "Mimarlık · İç Mekân · Mobilya",
  // Satır satır gelecek başlık
  titleLines: ["Zamansız", "mekânlar", "tasarlıyoruz."],
  description:
    "Konut, ofis ve ticari alanlarda projelendirmeden uygulamaya, kendi atölyemizde ürettiğimiz mobilyalara kadar uçtan uca tasarım.",
} as const;

/**
 * İLETİŞİM — Gerçek iletişim bilgileri.
 * `tel:` ve `wa.me` için boşluksuz, uluslararası formatı (90...) kullanın.
 */
export const contact = {
  phoneDisplay: "+90 531 263 87 47",
  phone: "905312638747",
  whatsappDisplay: "+90 531 263 87 47",
  whatsapp: "905312638747",
  whatsappMessage: "Merhaba, projem hakkında bilgi almak istiyorum.",
  email: "info@fetihmimarlik.com",
  address: "Güneşli Mah. 1334. Sk. No: 6/B, Bağcılar / İstanbul 34220",
  hours: [
    { day: "Pazartesi – Cuma", time: "09:00 – 18:00" },
    { day: "Cumartesi", time: "10:00 – 16:00" },
    { day: "Pazar", time: "Kapalı" },
  ],
  // Google Maps embed (API anahtarı gerektirmez).
  mapEmbed:
    "https://www.google.com/maps?q=Güneşli+Mahallesi+1334.+Sokak+No+6+Bağcılar+İstanbul&z=15&output=embed",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=Güneşli+Mahallesi+1334.+Sokak+No+6+Bağcılar+İstanbul",
  social: {
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/",
    facebook: "https://facebook.com/",
  },
} as const;

/** WhatsApp sohbet bağlantısı (önceden doldurulmuş mesajla). */
export const whatsappLink = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
  contact.whatsappMessage
)}`;
