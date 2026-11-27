import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aurora — Jewelry for your own kind of light",
  description: "Thoughtfully crafted jewelry, made slowly in Morocco and worn everywhere.",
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
      <body className="antialiased">{children}</body>
    </html>
  );
}
