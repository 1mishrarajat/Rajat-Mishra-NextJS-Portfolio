import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rajat Mishra | Full Stack Developer in Lucknow, India",
  description:
    "Rajat Mishra is a Full Stack Developer in Lucknow, India, specializing in React.js, Next.js, JavaScript, PHP, Laravel, MySQL and modern web application development.",
  metadataBase: new URL("https://rajat-mishra-portfolio.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Rajat Mishra | Full Stack Developer",
    description:
      "Full Stack Developer based in Lucknow, India. Explore my portfolio and development projects.",
    url: "https://rajat-mishra-portfolio.vercel.app/",
    siteName: "Rajat Mishra Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
