import type { Metadata } from "next";
import { NewsletterPopup } from "@/components/newsletter-popup";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://aurora-jewels.netlify.app"),
  title: {
    default: "Aurora | Jewelry & Nail Guides",
    template: "%s | Aurora",
  },
  description: "Jewelry and nail guides grounded in proportion, materials, practical care and wearable inspiration.",
  applicationName: "Aurora",
  authors: [{ name: "Aurora Editorial" }],
  creator: "Aurora Editorial",
  publisher: "Aurora",
  category: "Style",
  keywords: ["jewelry guides", "nail guides", "nail art", "cat eye chrome nails", "short almond nails", "jewelry metals", "necklace layering"],
  other: {
    "codex-preview": "development",
  },
  openGraph: { type: "website", siteName: "Aurora", title: "Aurora | Jewelry & Nail Guides", description: "Jewelry and nail guides grounded in proportion, materials, practical care and wearable inspiration.", url: "/" },
  twitter: { card: "summary_large_image", title: "Aurora | Jewelry & Nail Guides", description: "Jewelry and nail guides grounded in proportion, materials, practical care and wearable inspiration." },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body><NewsletterPopup/>{children}</body>
    </html>
  );
}
