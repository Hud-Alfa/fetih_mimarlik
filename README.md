# Fetih Mimarlık & Mobilya — Premium Web Deneyimi

Awwwards seviyesinde, dinamik bir mimari portfolyo/blog deneyimi.
Next.js 15 (App Router) + React 19, Tailwind CSS v4, Framer Motion ve Lenis ile kuruldu.

## Teknoloji Yığını

| Katman | Seçim |
|---|---|
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Stil | Tailwind CSS v4 + shadcn/ui (CSS değişkenleri) |
| Animasyon | Framer Motion |
| Smooth Scroll | Lenis (`lenis/react`) |
| Tipografi animasyonu | split-type |
| Fontlar | Fraunces (serif) + Inter (sans) — `next/font` |

## Kurulum

> Not: Bu ortamdaki sandbox kısıtı nedeniyle komutlar elle çalıştırılmalıdır.

```bash
npm install
npm run dev
```

Ardından http://localhost:3000 adresini aç.

### (Opsiyonel) shadcn/ui bileşenleri eklemek

```bash
npx shadcn@latest add button sheet navigation-menu separator card
```

## Klasör Yapısı

```
src/
├── app/                # App Router (layout, sayfalar, globals.css)
├── components/
│   ├── layout/         # header, page-transition
│   ├── sections/       # hero (+ ileride about, services, projects)
│   ├── shared/         # smooth-scroll, custom-cursor, magnetic, reveal, parallax
│   └── ui/             # shadcn bileşenleri (eklenince)
├── hooks/              # use-mouse-position
└── lib/                # utils (cn), data (içerik)
```

## Dinamizm Bileşenleri

- **SmoothScroll** — Lenis ile pürüzsüz kaydırma (`components/shared/smooth-scroll.tsx`)
- **CustomCursor** — `data-cursor="hover"` / `"text"` ile reaktif özel imleç
- **Magnetic** — manyetik buton/link çekimi
- **Reveal / RevealItem** — scroll-triggered fade-up + stagger
- **Parallax** — kaydırmaya bağlı derinlik efekti
- **Hero** — slow-pan arka plan + split-type başlık + scroll parallax

## Yapılacaklar

- [ ] Gerçek iletişim bilgilerini `src/lib/data.ts` içinde güncelle (şu an placeholder)
- [ ] Görselleri `public/images/` altına ekleyip Unsplash bağlantılarını değiştir
- [ ] `projeler`, `hizmetler`, `hakkimizda`, `iletisim` sayfalarını oluştur
```
