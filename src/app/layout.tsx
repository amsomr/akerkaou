import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic"],
  variable: "--font-cairo",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.akerkaou.org";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "جمعية أقرقاو للتنمية | يداً بيد من أجل نهضة أقرقاو",
    template: "%s | جمعية أقرقاو للتنمية",
  },
  description: "الموقع الرسمي لجمعية أقرقاو للتنمية بجماعة تامري، عمالة أكادير إداوتنان. مبادرات أهلية وتنموية لفك العزلة، تأهيل المسالك، والنهوض بقرية أقرقاو.",
  keywords: [
    "جمعية أقرقاو للتنمية",
    "دوار أقرقاو",
    "جماعة تامري",
    "عمالة أكادير إداوتنان",
    "جهة سوس ماسة",
    "العمل الجمعوي",
    "فك العزلة",
    "مشاريع تنموية بالمغرب",
    "قفة رمضان",
    "النقل المدرسي تامري",
    "إنارة أقرقاو"
  ],
  authors: [{ name: "جمعية أقرقاو للتنمية" }],
  creator: "جمعية أقرقاو للتنمية",
  publisher: "جمعية أقرقاو للتنمية",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ar_MA",
    url: siteUrl,
    siteName: "جمعية أقرقاو للتنمية",
    title: "جمعية أقرقاو للتنمية | يداً بيد من أجل نهضة أقرقاو",
    description: "الموقع الرسمي لجمعية أقرقاو للتنمية بجماعة تامري، عمالة أكادير إداوتنان. مبادرات أهلية وتنموية لفك العزلة وتأهيل البنية التحتية.",
    images: [
      {
        url: "/hero-bg.jpg",
        width: 1200,
        height: 630,
        alt: "دوار أقرقاو - جماعة تامري",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "جمعية أقرقاو للتنمية",
    description: "يداً بيد من أجل نهضة وتنمية أقرقاو - جماعة تامري",
    images: ["/hero-bg.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// ... (existing imports)

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${cairo.variable} antialiased bg-background text-zinc-900 font-[family-name:var(--font-cairo)] min-h-screen flex flex-col`}
      >
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
