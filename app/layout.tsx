import type { Metadata } from "next";
import "./globals.css";
import MetaPixel from "./MetaPixel";

export const metadata: Metadata = {
  title: "Aurora — Jewelry for your own kind of light",
  description: "Gold-tone stainless steel jewelry that doesn’t tarnish. Delivery across Morocco, cash on delivery.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar-MA" dir="rtl">
      <body className="antialiased"><MetaPixel />{children}</body>
    </html>
  );
}
