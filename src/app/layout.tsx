import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import CallButton from "@/components/CallButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kmbusinesssolutions.vercel.app"),
  title: {
    template: "%s | KM Business Solutions",
    default: "KM Business Solutions | Registration, Licensing & Marketing Hyderabad",
  },
  description:
    "Expert registration & licensing compliance for GST, Trade Licence, Labour Licence, FSSAI Food Licence. Custom SEO and digital marketing services in Malkajgiri, Hyderabad.",
  keywords: [
    "GST Registration Hyderabad",
    "Trade Licence Malkajgiri",
    "Labour Licence Telangana",
    "FSSAI Food Licence Hyderabad",
    "Digital Marketing Agency Hyderabad",
    "Local SEO Hyderabad",
    "Business Registration Hyderabad",
    "KM Business Solutions",
  ],
  authors: [{ name: "KM Business Solutions" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://kmbusinesssolutions.vercel.app",
    siteName: "KM Business Solutions",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "KM Business Solutions - Business Licensing & Digital Marketing Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KM Business Solutions",
    description: "Business Registration & Digital Marketing Services in Hyderabad",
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
    <html lang="en" className="h-full scroll-smooth">
      <body
        className={`${geistSans.className} ${geistMono.variable} min-h-screen flex flex-col bg-neutral-background-light dark:bg-primary-950 text-slate-900 dark:text-slate-100 antialiased`}
      >
        <Header />
        <main className="flex-grow pt-16">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <CallButton />
      </body>
    </html>
  );
}
