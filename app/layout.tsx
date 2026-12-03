import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import JsonLd from "@/components/JsonLd";
import { firm, siteUrl } from "@/lib/data";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const sans = Manrope({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const viewport: Viewport = { themeColor: "#5B1724", width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${firm.name} | Advocates in Nairobi, Kenya`, template: `%s | ${firm.short}` },
  description: "Onchwati and Associates Advocates is a Nairobi law firm providing legal representation and advice in criminal defence, litigation, property, business, family, employment and notarial matters.",
  applicationName: firm.name,
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-48.png", type: "image/png", sizes: "48x48" },
    ],
  },
  manifest: "/manifest.webmanifest",
  openGraph: { siteName: firm.name, locale: "en_KE", type: "website", images: [{ url: "/logo-full.png", width: 1536, height: 1024, alt: firm.name }] },
  twitter: { card: "summary_large_image", images: ["/logo-full.png"] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: firm.name,
    url: siteUrl,
    image: `${siteUrl.replace(/\/+$/, "")}/logo-full.png`,
    telephone: firm.phone,
    email: firm.email,
    slogan: firm.motto,
    address: { "@type": "PostalAddress", streetAddress: "Arch Business Centre, 2nd Floor, Eastern Bypass, Opp. Aga Khan Hospital", addressLocality: "Nairobi", addressCountry: "KE" },
    areaServed: "Nairobi, Kenya",
  };
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-2 focus:text-maroon">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
        <JsonLd data={ld} />
      </body>
    </html>
  );
}
