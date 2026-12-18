import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const siteUrl = "https://www.stonehouseschipshop.co.uk";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Stonehouse’s Fish & Chips Lingdale | 150 Years of Tradition",
    template: "%s | Stonehouse’s Fish & Chips",
  },
  description:
    "Traditional fish and chips in Lingdale, cooked in beef dripping. In the same family for over 150 years. View our menu, prices and opening times.",
  keywords: [
    "Stonehouse’s fish and chips",
    "Stonehouses fish and chips",
    "fish and chips Lingdale",
    "chip shop Lingdale",
    "Lingdale takeaway",
    "fish and chips Saltburn",
    "village fish and chips",
    "local fish and chips",
    "family run fish and chips",
  ],
  openGraph: {
    title: "Stonehouse’s Fish & Chips | Lingdale",
    description:
      "Over 150 years in the same family. Traditional fish and chips cooked in beef dripping in Lingdale.",
    url: siteUrl,
    siteName: "Stonehouse’s Fish & Chips",
    images: [
      {
        url: "/images/stonehouses-fish-and-chips-branded.png",
        width: 1200,
        height: 630,
        alt: "Stonehouse’s fish and chips",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Stonehouse’s Fish & Chips | Lingdale",
    description:
      "Traditional Lingdale fish and chips, cooked in beef dripping. Over 150 years in the same family.",
    images: ["/images/stonehouses-fish-and-chips-branded.png"],
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
