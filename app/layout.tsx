import type { Metadata } from "next";
import { Inter, Noto_Serif_JP } from "next/font/google";
import Header from "@/components/Header";
import "./globals.css";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const notoSerifJP = Noto_Serif_JP({
  variable: "--font-noto-serif-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
metadataBase: new URL(
  "https://contrecamp.vercel.app"
),

  title: {
    default: "CONTRECHAMP",
    template: "%s | CONTRECHAMP",
  },

  description:
    "映画を読むための批評。映画から世界へ向けて思考を開く。",

openGraph: {
  title: "CONTRECHAMP",
  description:
    "映画を読むための批評。映画から世界へ向けて思考を開く。",
  type: "website",
  locale: "ja_JP",
  siteName: "CONTRECHAMP",
  images: [
    {
      url: "/ogp.png",
      width: 1200,
      height: 630,
      alt: "CONTRECHAMP",
    },
  ],
},

  twitter: {
    card: "summary_large_image",
    title: "CONTRECHAMP",
    description:
      "映画を読むための批評。映画から世界へ向けて思考を開く。",
        images: ["/ogp.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${inter.variable} ${notoSerifJP.variable} antialiased`}
      >
<Header />
{children}
<Footer />
      </body>
    </html>
  );
}