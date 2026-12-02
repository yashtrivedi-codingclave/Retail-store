import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import "./globals.css";
import TopBar from "@/components/layout/TopBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "A1 Liquidation Bargain | Discount Home Appliances in Alabama – Ascent Groups LLC",
  description:
    "Save up to 70% on brand-name refrigerators, washers, dryers, microwaves & more. Overstock, open-box & tested customer-return appliances in Alabama.",
  keywords: [
    "discount appliances Alabama",
    "liquidation appliances",
    "open box appliances",
    "scratch and dent appliances",
    "appliance outlet Montgomery AL",
    "cheap refrigerators Alabama",
    "used washer dryer Alabama",
    "Ascent Groups LLC",
  ],
  openGraph: {
    title:
      "A1 Liquidation Bargain | Discount Home Appliances in Alabama",
    description:
      "Save up to 70% on brand-name refrigerators, washers, dryers & more. Alabama's #1 appliance liquidator.",
    type: "website",
    locale: "en_US",
    siteName: "A1 Liquidation Bargain",
  },
  twitter: {
    card: "summary_large_image",
    title: "A1 Liquidation Bargain | Discount Home Appliances in Alabama",
    description:
      "Save up to 70% on brand-name refrigerators, washers, dryers & more.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: "A1 Liquidation Bargain",
  alternateName: "Ascent Groups LLC",
  description:
    "Discount home appliances — overstock, open-box, and customer-return appliances at liquidation prices in Alabama.",
  telephone: "+1-334-354-9888",
  email: "a1liquidationbargain@gmail.com",
  address: {
    "@type": "PostalAddress",
    // TODO: replace with real address once confirmed by client
    addressRegion: "AL",
    addressCountry: "US",
  },
  openingHoursSpecification: [],
  priceRange: "$$",
  currenciesAccepted: "USD",
  paymentAccepted: "Cash, Credit Card, Debit Card, Zelle, CashApp",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${bricolage.variable} ${geist.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-brand-bg text-brand-text">
        <TopBar />
        <p className="border-b border-brand-border bg-brand-orange-light px-4 py-2 text-center text-xs text-brand-dark">
          <strong>Storefront demo</strong> · Product images, pricing, and availability are examples.
        </p>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
