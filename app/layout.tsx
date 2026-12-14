import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { SITE_URL } from "@/lib/seo";
import Script from "next/script";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  verification: {
    google: 'UaC_wYC2qhgumwfdDbsZXVSQQlXgdK4uFipOyqiSLzw',
  },
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Rajat Mishra | Full Stack Developer & Expert in Lucknow",
    template: "%s | Rajat Mishra",
  },

  description:
    "Full Stack Developer & Expert in Lucknow building React, Next.js, PHP, CodeIgniter 4 & Symfony apps. View Rajat Mishra's work.",

  keywords: [
    "Full Stack Developer",
    "Full Stack Developer in Lucknow",
    "Full Stack Expert in Lucknow",
    "Full Stack Web Developer Lucknow",
    "Rajat Mishra",
    "Rajat Mishra Full Stack Developer",
    "React Developer in Lucknow",
    "Next.js Developer in Lucknow",
    "PHP CodeIgniter 4 Developer Lucknow",
    "Symfony Developer Lucknow",
    "Web Developer in Lucknow",
    "Web Developer Gomti Nagar Lucknow",
    "Web Developer Vibhuti Khand Lucknow",
    "Hire Full Stack Developer Lucknow",
  ],

  authors: [{ name: "Rajat Mishra", url: SITE_URL }],
  creator: "Rajat Mishra",
  publisher: "Rajat Mishra",

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.png", type: "image/png", sizes: "48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },

  openGraph: {
    title: "Rajat Mishra | Full Stack Developer & Expert in Lucknow",
    description:
      "Full Stack Developer & Expert in Lucknow building React, Next.js, PHP, CodeIgniter 4 & Symfony apps. View Rajat Mishra's work.",
    url: SITE_URL,
    siteName: "Rajat Mishra Portfolio",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/projects/portfolio-showcase.webp",
        width: 1440,
        height: 900,
        alt: "Rajat Mishra — Full Stack Developer & Expert in Lucknow",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Rajat Mishra | Full Stack Developer & Expert in Lucknow",
    description:
      "Full Stack Developer & Expert in Lucknow building React, Next.js, PHP, CodeIgniter 4 & Symfony apps. View Rajat Mishra's work.",
    images: ["/images/projects/portfolio-showcase.webp"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      
<head>
  <Script
    src="https://www.googletagmanager.com/gtag/js?id=G-2HWKCV53CH"
    strategy="beforeInteractive"
  />

  <Script
    id="google-analytics"
    strategy="beforeInteractive"
  >
    {`
      window.dataLayer = window.dataLayer || [];
      function gtag(){window.dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-2HWKCV53CH');
    `}
  </Script>
</head>

      <body className="min-h-screen bg-[#f3f6fa] text-[#071426] antialiased">
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
