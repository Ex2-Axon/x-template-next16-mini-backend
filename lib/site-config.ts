import { BRAND_CONFIG, FOOTER_CONFIG, THEME_MODE } from "@/lib/config";

export interface SiteConfig {
  siteTitle: string;
  siteDescription: string;
  contactEmail: string;
  themeMode: "dark" | "light";
  brandName: string;
  brandTagline: string;
  brandDescription: string;
  brandNote: string;
  salesBadgeText: string;
  donateButtonText: string;
  donateButtonLink: string;
  officeAddress: string;
  officePhone: string;
  socialLinks: Array<{ name: string; href: string; icon: string }>;
  quickMenu: Array<{ text: string; href: string }>;
  expertServices: Array<{ text: string; href: string }>;
}

export function getDefaultConfig(): SiteConfig {
  return {
    siteTitle: BRAND_CONFIG.websiteName,
    siteDescription: BRAND_CONFIG.websiteTagline,
    contactEmail: FOOTER_CONFIG.officeEmail,
    themeMode: THEME_MODE,
    brandName: FOOTER_CONFIG.brandName,
    brandTagline: FOOTER_CONFIG.brandTagline,
    brandDescription: FOOTER_CONFIG.brandDescription,
    brandNote: FOOTER_CONFIG.brandNote,
    salesBadgeText: BRAND_CONFIG.salesBadgeText,
    donateButtonText: BRAND_CONFIG.donateButtonText,
    donateButtonLink: BRAND_CONFIG.donateButtonLink,
    officeAddress: FOOTER_CONFIG.officeAddress,
    officePhone: FOOTER_CONFIG.officePhone,
    socialLinks: FOOTER_CONFIG.socialLinks,
    quickMenu: FOOTER_CONFIG.quickMenu,
    expertServices: FOOTER_CONFIG.expertServices,
  };
}
