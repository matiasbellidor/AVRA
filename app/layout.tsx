import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import MobileBar from "@/components/MobileBar";
import BrandIntro from "@/components/BrandIntro";
import AnalyticsListener from "@/components/AnalyticsListener";
import RevealObserver from "@/components/RevealObserver";
import PointerFX from "@/components/fx/PointerFX";
import { SITE } from "@/content/site";

// Satoshi (Indian Type Foundry via Fontshare, commercial licence confirmed by AVRA), self-hosted.
const satoshi = localFont({
  src: [
    { path: "./fonts/Satoshi-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Satoshi-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Satoshi-Bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/Satoshi-BoldItalic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-satoshi",
  display: "swap",
});
// IBM Plex Mono (OFL): only IDs and dashboard data, so it is not preloaded.
const plexMono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-plex-mono",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `AVRA · ${SITE.tagline}`, template: "%s · AVRA" },
  description: SITE.description,
  applicationName: "AVRA",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "AVRA",
    title: `AVRA · ${SITE.tagline}`,
    description: SITE.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "AVRA. Del clic al cliente. Marketing & Tech para negocios reales." }],
  },
  twitter: { card: "summary_large_image", title: `AVRA · ${SITE.tagline}`, description: SITE.description, images: ["/og.png"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FCFCFA",
  colorScheme: "light",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "AVRA",
  url: SITE.url,
  logo: `${SITE.url}/brand/avra-app-icon.svg`,
  slogan: SITE.tagline,
  description: SITE.description,
  areaServed: { "@type": "Country", name: "Argentina" },
  contactPoint: [{ "@type": "ContactPoint", telephone: "+5491168300606", contactType: "sales", availableLanguage: ["es"] }],
};

// Runs before the first paint: marks JS support (reveals stay visible without JS)
// and skips the brand intro after its first showing in this session.
// If the reveal observer has not started after 3 s (JS failed), show everything.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');setTimeout(function(){if(!d.classList.contains('reveal-ready'))d.classList.add('reveal-fallback')},3000);try{if(sessionStorage.getItem('avra-intro')){d.classList.add('intro-seen')}else{sessionStorage.setItem('avra-intro','1')}}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR" className={`${satoshi.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body>
        <a href="#contenido" className="skip-link">
          Saltar al contenido
        </a>
        <BrandIntro />
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <MobileBar />
        <AnalyticsListener />
        <RevealObserver />
        <PointerFX />
      </body>
    </html>
  );
}
