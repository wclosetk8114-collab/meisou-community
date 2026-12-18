import "./globals.css";
import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import PageView from "@/components/PageView";

const TITLE = `${SITE.name}｜瞑想コミュニティ・オンライン瞑想｜瞑想×思想`;
const DESC = `毎日の瞑想で静けさにもどり、視座をひらく、瞑想×思想の会員制コミュニティ。初心者でも、オンラインで一緒に瞑想できて、わからないことも質問できます。12/31まで会員の機能が無料（通常 月額${SITE.monthly.toLocaleString()}円・税込）。`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: TITLE,
  description: DESC,
  keywords: ["瞑想", "瞑想コミュニティ", "オンライン瞑想", "瞑想 初心者", "瞑想 習慣", "マインドフルネス", "瞑想会", "瞑想 やり方", "くう", "KUU", "つっちー"],
  applicationName: SITE.name,
  authors: [{ name: "つっちー" }],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: SITE.name,
    title: TITLE,
    description: DESC,
    url: SITE.url,
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      alternateName: ["KUU", "くう 瞑想コミュニティ"],
      description: DESC,
      inLanguage: "ja",
    },
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#org`,
      name: SITE.name,
      url: SITE.url,
      sameAs: SITE.sns.map((s) => s.url),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@500;600;700&family=Zen+Kaku+Gothic+New:wght@400;500;700&family=Cormorant+Garamond:wght@500&display=swap" rel="stylesheet" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}<PageView /></body>
    </html>
  );
}
