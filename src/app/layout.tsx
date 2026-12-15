import { ApplyModalProvider } from "@/components/form/ApplyModal";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { siteConfig } from "@/data/homepage";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Texas Medical Marijuana Card | Licensed Doctor Evaluations",
  description:
    "Apply for a Texas medical marijuana evaluation online with licensed physicians. Secure telehealth, transparent pricing, and HIPAA-conscious care.",
  metadataBase: new URL(siteConfig.canonicalUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Texas Medical Marijuana Card | Licensed Doctor Evaluations",
    description:
      "Connect with licensed Texas physicians for professional medical marijuana evaluations online.",
    url: siteConfig.canonicalUrl,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Texas Medical Marijuana Card | Licensed Doctor Evaluations",
    description:
      "Secure online medical marijuana evaluations with licensed Texas physicians.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} min-h-full scroll-smooth`}>
      <body className="flex min-h-full flex-col overflow-x-clip bg-background text-foreground antialiased">
        <ApplyModalProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ApplyModalProvider>
      </body>
    </html>
  );
}