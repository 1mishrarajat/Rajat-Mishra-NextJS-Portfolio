import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://rajat-mishra-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Rajat Mishra | Full Stack Developer in Lucknow, India",
    template: "%s | Rajat Mishra",
  },

  description:
    "Rajat Mishra is a Full Stack Developer based in Lucknow, India, specializing in React.js, Next.js, JavaScript, PHP, Laravel, CodeIgniter, WordPress, Magento and MySQL. Explore his portfolio, projects and experience.",

  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },  

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Rajat Mishra | Full Stack Developer in Lucknow",
    description:
      "Explore the portfolio of Rajat Mishra, a Full Stack Developer in Lucknow specializing in React.js, Next.js, PHP and Laravel.",
    url: SITE_URL,
    siteName: "Rajat Mishra Portfolio",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Rajat Mishra | Full Stack Developer",
    description:
      "Full Stack Developer in Lucknow, India. Explore my projects, skills and experience.",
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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
