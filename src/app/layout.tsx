import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";
import "./globals.css";
import { site, instagramUrl } from "@/content/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { QuickContact } from "@/components/QuickContact";

const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const condensed = Sofia_Sans_Extra_Condensed({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-condensed", display: "swap" });

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const base = host ? `https://${host}` : "http://localhost:3000";
const description =
  "Personal training and performance coaching with Calum McNeill at Elation Fitness Training in Glasgow. Strength, HYROX, running and general fitness. Book a free consultation.";

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: { default: "Elationcal | Personal training in Glasgow with Calum McNeill", template: "%s | Elationcal" },
  description,
  robots: { index: site.searchable, follow: site.searchable },
  openGraph: { type: "website", locale: "en_GB", siteName: "Elationcal", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Calum McNeill running, beside the Elationcal name" }] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#0a0b0d", viewportFit: "cover" };

const business = {
  "@context": "https://schema.org", "@type": "LocalBusiness", name: "elationcal", description, url: base,
  image: `${base}/og.jpg`, telephone: "+447833993923", email: site.email, founder: { "@type": "Person", name: site.name },
  address: { "@type": "PostalAddress", streetAddress: "Elation Fitness Training, 419 Balmore Road, Parkhouse Business Park", addressLocality: "Glasgow", postalCode: "G22 6NU", addressCountry: "GB" },
  ...(instagramUrl ? { sameAs: [instagramUrl] } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${body.variable} ${condensed.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="btn btn-white fixed left-4 top-3 z-[70] -translate-y-24 focus:translate-y-0">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <QuickContact />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
      </body>
    </html>
  );
}
