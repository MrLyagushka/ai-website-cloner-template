import type { Metadata, Viewport } from "next";
import { Golos_Text, Manrope } from "next/font/google";
import "./globals.css";
import "@/components/sites/happ-promo/site.css";

const golos = Golos_Text({
  variable: "--font-golos",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const title = "Как скачать Happ на iPhone в России — смена региона | happ.promo";
const description =
  "Пошаговая инструкция, как скачать Happ (хапп) на айфон в России: второй Apple ID другой страны или смена региона App Store, без оплаты и без потери iCloud.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://happ.promo/kak-skachat-happ-na-iphone/",
  },
  icons: {
    icon: [
      { url: "/sites/happ-promo/favicon.ico", sizes: "32x32" },
      { url: "/sites/happ-promo/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/sites/happ-promo/apple-touch-icon.png",
  },
  openGraph: {
    type: "article",
    siteName: "happ.promo",
    locale: "ru_RU",
    title: "Как скачать Happ на iPhone в России — смена региона",
    description,
    url: "https://happ.promo/kak-skachat-happ-na-iphone/",
    images: ["https://happ.promo/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Как скачать Happ на iPhone в России — смена региона",
    description,
    images: ["https://happ.promo/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0f1a12",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${golos.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
