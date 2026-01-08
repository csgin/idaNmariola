# Kancelaria Prawnicza - Website

Profesjonalna strona internetowa dla kancelarii prawniczej zbudowana w Next.js 14 z App Router.

## 🚀 Technologie

- **Framework**: Next.js 14 (App Router)
- **Język**: TypeScript
- **Styling**: Tailwind CSS
- **Content**: MDX dla dynamicznej treści
- **Deployment**: Vercel

## 🎨 Funkcjonalności

- ✅ Responsywny design (mobile-first)
- ✅ SEO-friendly
- ✅ Statyczne generowanie stron (SSG)
- ✅ System zarządzania treścią (MDX)
- ✅ Integracja z Google Maps
- ✅ Formularz kontaktowy
- ✅ Profesjonalne komponenty
- ✅ Optymalizacja wydajności

## 📦 Instalacja

```bash
# Zainstaluj zależności
npm install

# Uruchom serwer deweloperski
npm run dev

# Zbuduj aplikację
npm run build

# Uruchom aplikację produkcyjną
npm start
```

## 🏗️ Struktura Projektu

```
/app
├── layout.tsx              # Global layout
├── page.tsx                # Strona główna
├── o-nas/                  # Strona "O Nas"
├── adwokaci/               # Lista adwokatów
├── specjalizacje/          # Lista i szczegóły specjalizacji
│   └── [slug]/
├── kontakt/                # Strona kontaktowa z formularzem
└── components/             # Komponenty reużywalne
    ├── Navigation.tsx
    ├── Footer.tsx
    ├── Card.tsx
    └── SectionHeader.tsx

/content
└── specjalizacje/          # MDX content dla specjalizacji
    ├── prawo-gospodarcze.mdx
    ├── prawo-rodzinne.mdx
    └── prawo-nieruchomosci.mdx

/lib
└── content.ts              # Helpery do obsługi MDX
```

## 🎨 Kolory

- **Primary (Bottle Green)**: `#2C5530`
- **Gold**: `#D4AF37`
- **Neutral**: Skala szarości

## 📝 Dodawanie Nowej Specjalizacji

1. Utwórz plik MDX w `content/specjalizacje/nazwa.mdx`
2. Dodaj frontmatter z metadanymi
3. Napisz treść w Markdown
4. Strona zostanie automatycznie wygenerowana

Przykład:

```mdx
---
title: "Nazwa Specjalizacji"
slug: "nazwa-specjalizacji"
description: "Krótki opis"
category: "specjalizacje"
icon: "🏢"
---

# Treść specjalizacji...
```

## 🚀 Deployment

### Vercel (Rekomendowane)

1. Push kodu do GitHub
2. Połącz repozytorium z Vercel
3. Vercel automatycznie wykryje Next.js i wdroży aplikację

### Inne platformy

```bash
npm run build
# Upload katalogu .next i public
```

## 📞 Kontakt

Aby zmienić dane kontaktowe, edytuj:
- `app/components/Footer.tsx`
- `app/kontakt/page.tsx`

## 📄 Licencja

Prywatne - Kancelaria Prawnicza

---

Wykonane zgodnie ze specyfikacją: Next.js 14, TypeScript, Tailwind CSS, MDX, Mobile-first, SEO
