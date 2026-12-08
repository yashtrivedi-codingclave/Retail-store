import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { store } from "@/data/store";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], display: "swap" });
const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: { default: `${store.name} | Montgomery, AL`, template: `%s | ${store.name}` },
  description: "Browse home storage, kitchen essentials, furniture, and more at A1 Liquidation & Bargain Outlet in Montgomery, Alabama. Ask about pallet sales and plan your visit.",
  icons: { icon: "/a1-icon.svg" },
};

const storeSchema = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: store.name,
  telephone: store.phone,
  address: { "@type": "PostalAddress", streetAddress: store.address, addressLocality: "Montgomery", addressRegion: "AL", postalCode: "36110", addressCountry: "US" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${bricolage.variable} ${geist.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-brand-bg text-brand-text">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(storeSchema) }} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
