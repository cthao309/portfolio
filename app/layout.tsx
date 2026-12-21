import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Charlie Thao | Full-Stack Software Engineer",
  description:
    "Charlie Thao is a San Francisco-based Full-Stack Software Engineer specializing in React, Next.js, TypeScript, internal tools and AI-powered applications.",
  authors: [{ name: "Charlie Thao" }],
  creator: "Charlie Thao",
  openGraph: {
    title: "Charlie Thao | Full-Stack Software Engineer",
    description:
      "Explore my software engineering experience, projects and technical skills.",
    type: "website",
    siteName: "Charlie Thao",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Charlie Thao | Full-Stack Software Engineer",
    description:
      "Explore my software engineering experience, projects and technical skills.",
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
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <a
          href="#main-content"
          className="sr-only z-50 rounded-lg bg-primary px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to main content
        </a>

        <Header />

        {children}

        <Footer />
      </body>
    </html>
  );
}
