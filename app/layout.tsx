import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import BrandNavbar from "./components/brand-navbar";
import Footer from "./components/Footer";
import CookieBanner from "./components/CookieBanner";
import { cookies } from "next/headers";
import { getDefaultConfig, type SiteConfig } from "@/lib/site-config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Microtronic Donate & Payment",
  description: "Modern landing page for Microtronic Thailand donations and payment flows.",
};

async function getSiteConfig(): Promise<SiteConfig> {
  const cookieStore = await cookies();
  const savedConfig = cookieStore.get("site-config");
  
  const defaultConfig = getDefaultConfig();
  
  if (savedConfig) {
    try {
      const parsedConfig: Partial<SiteConfig> = JSON.parse(savedConfig.value);
      // Ensure arrays always have defaults if missing
      return {
        ...defaultConfig,
        ...parsedConfig,
        quickMenu: parsedConfig.quickMenu || defaultConfig.quickMenu,
        expertServices: parsedConfig.expertServices || defaultConfig.expertServices,
        socialLinks: parsedConfig.socialLinks || defaultConfig.socialLinks,
      };
    } catch (error) {
      // Fall through to default
    }
  }
  
  return defaultConfig;
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const config = await getSiteConfig();
  
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased ${config.themeMode === "light" ? "light" : ""}`}
    >
      <body className="min-h-full bg-background font-sans antialiased">
        <BrandNavbar />
        {children}
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
