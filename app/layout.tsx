// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CustomCursor } from "@/components/custom-cursor";
import { ScrollProgress } from "@/components/scroll-progress";

import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "株式会社SAND | 小さな信頼を積み、大きな挑戦を共に",
    template: "%s | 株式会社SAND",
  },
  description:
    "AI活用・クリエイティブ・マーケ支援を一気通貫で。株式会社SANDは、Web制作・映像制作・YouTube運用・ライブコマースまで、企業の成長をトータルサポートします。",
  keywords: ["AI導入", "Web制作", "映像制作", "YouTube運用", "ライブコマース", "株式会社SAND"],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "株式会社SAND",
  alternateName: "SAND Inc.",
  url: "https://sandphoto.net",
  logo: "https://sandphoto.net/logo.png",
  description: "写真撮影・動画撮影・ホームページ制作・AI教育研修を提供する企業。",
  foundingDate: "2023-03-16",
  address: {
    "@type": "PostalAddress",
    streetAddress: "二日町１７−２９ 菊田ビル2階",
    addressLocality: "仙台市青葉区",
    addressRegion: "宮城県",
    postalCode: "980-0802",
    addressCountry: "JP",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: "front@sand-sendai.com",
    telephone: "+81-22-200-6525",
    areaServed: "JP",
    availableLanguage: "Japanese",
  },
  knowsAbout: [
    "Photography",
    "Video Production",
    "Web Development",
    "AI Training",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body className={`min-h-screen bg-white text-neutral-900 ${inter.className}`}>
        <ScrollProgress />
        <CustomCursor />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Light Mode - Clean white background */}
        <div className="relative min-h-screen bg-white">
          {/* コンテンツ本体 */}
          <div className="relative z-10 flex min-h-screen flex-col">
            {/* ★ 全ページ共通ヘッダー */}
            <Header />

            {/* ★ ページごとの中身 */}
            {children}

            {/* ★ 全ページ共通フッター */}
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
