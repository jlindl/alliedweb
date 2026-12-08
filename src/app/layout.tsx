import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ScrollToTopOnNavigation from "../components/ScrollToTopOnNavigation";
import StayInTouch from "../components/StayInTouch";
import Footer from "../components/Footer";
import { GoogleAnalytics } from "../components/analytics/GoogleAnalytics";
import { CookieBanner } from "../components/analytics/CookieBanner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Allied Insurance",
  description: "Specialist insurance and risk solutions by Allied Insurance.",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
  <ScrollToTopOnNavigation />
        {children}
        <StayInTouch />
        <Footer />
        {/* Google Analytics 4: Consent Mode v2, cookies only after "Accept" in the banner. */}
        <GoogleAnalytics />
        <CookieBanner />
      </body>
    </html>
  );
}
