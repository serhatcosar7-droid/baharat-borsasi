import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Baharat Borsası - Baharat ve Şifalı Bitki Tedarik Platformu",
  description: "Baharat ve şifalı bitki taleplerinizi yayınlayın, güvenilir tedarikçilerden teklif alın. İlk 3 ay ücretsiz teklif sistemi.",
  keywords: "baharat, şifalı bitki, tedarik, teklif, B2B, baharat borsası",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" style={{ height: "100%" }}>
      <body style={{ minHeight: "100%", display: "flex", flexDirection: "column" }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
