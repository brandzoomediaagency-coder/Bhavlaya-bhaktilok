import type { Metadata, Viewport } from "next";
import { Mukta, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { FloatingQuickAccess } from "@/components/layout/FloatingQuickAccess";
import { siteConfig, brandConfig } from "@/config/site";
import { configuredSocialLinks } from "@/config/brand";

// Mukta: UI and body text in Hindi and English. Tiro Devanagari Hindi: headings and verses.
const mukta = Mukta({
  subsets: ["devanagari", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-mukta",
  display: "swap",
});

const tiro = Tiro_Devanagari_Hindi({
  subsets: ["devanagari", "latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-tiro",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: brandConfig.themeColor,
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(brandConfig.activeDomain),
  title: {
    default: `${brandConfig.name} – Bhakti, Sanatan Knowledge, Mantra, Aarti & Spirituality`,
    template: `%s | ${brandConfig.nameHi} (${brandConfig.name})`,
  },
  description: brandConfig.description,
  keywords: [
    "भक्तिनगरी", "BhaktiNagari", "भजन", "मंत्र", "आरती", "चालीसा", "पंचांग", "दैनिक पंचांग",
    "व्रत त्योहार", "सनातन धर्म", "हिंदू धर्म", "श्रीमद्भगवद्गीता",
    "bhajan", "mantra", "aarti", "chalisa", "panchang", "sanatan dharma", "spirituality",
  ],
  authors: [{ name: brandConfig.companyName }],
  creator: brandConfig.companyName,
  publisher: brandConfig.name,
  robots: { index: true, follow: true, "max-image-preview": "large" as const },
  openGraph: {
    type: "website",
    url: brandConfig.activeDomain,
    title: `${brandConfig.name} – ${brandConfig.tagline}`,
    siteName: brandConfig.name,
    description: brandConfig.description,
    locale: brandConfig.locale,
    images: [{ url: `${brandConfig.activeDomain}/opengraph-image`, width: 1200, height: 630, alt: brandConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${brandConfig.name} – ${brandConfig.tagline}`,
    description: brandConfig.description,
    images: [`${brandConfig.activeDomain}/opengraph-image`],
  },
  alternates: {
    canonical: brandConfig.activeDomain,
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: brandConfig.name,
  },
  other: {
    "content-language": brandConfig.language,
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hi"
      className={`${mukta.variable} ${tiro.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": `${brandConfig.activeDomain}/#organization`,
                  name: brandConfig.name,
                  alternateName: [brandConfig.nameHi, ...brandConfig.formerNames],
                  url: brandConfig.activeDomain,
                  logo: {
                    "@type": "ImageObject",
                    url: `${brandConfig.activeDomain}/brand/logo-symbol-512.png`,
                    width: 512,
                    height: 512,
                  },
                  description: brandConfig.description,
                  sameAs: configuredSocialLinks().map(([, url]) => url),
                },
                {
                  "@type": "WebSite",
                  "@id": `${brandConfig.activeDomain}/#website`,
                  url: brandConfig.activeDomain,
                  name: brandConfig.name,
                  alternateName: brandConfig.nameHi,
                  publisher: { "@id": `${brandConfig.activeDomain}/#organization` },
                  inLanguage: brandConfig.language,
                  potentialAction: {
                    "@type": "SearchAction",
                    target: `${brandConfig.activeDomain}/search?q={search_term_string}`,
                    "query-input": "required name=search_term_string",
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased bg-ivory text-charcoal min-h-screen flex flex-col overflow-x-hidden">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileBottomNav />
        <FloatingQuickAccess />
      </body>
    </html>
  );
}
