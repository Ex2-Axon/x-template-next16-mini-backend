// Brand Configuration for Navbar
export const BRAND_CONFIG = {
  // Logo
  logoImageUrl: "/globe.svg", // You can change this to your own logo path

  // Website Name & Tagline
  websiteName: "AXON MINI BACKEND",
  websiteTagline: "Premium Template",

  // Sales Badge
  salesBadgeText: "ยอดขายกว่า 1.8 หมื่นล้านบาท",

  // Donate Button
  donateButtonText: "Micro Donate & Payment",
  donateButtonLink: "https://microtronic-thailand.github.io/micro-payment/",
};

// Footer Configuration
interface FooterLink {
  text: string;
  href: string;
}

interface SocialLink {
  name: string;
  href: string;
  icon: string;
}

export const FOOTER_CONFIG = {
  // Brand Section
  brandName: "Axon Mini Backend",
  brandTagline: "Premium Template",
  brandDescription: "บริการจัดทำเว็บไซต์ Next.js 16 Mini Backend ให้ทุกความกังวลของคุณสลายไปด้วย การทำเว็บไซต์ด้วยมาตรฐานความปลอดภัย และ ปรับแต่งได้ตามใจคุณ",
  brandNote: "สร้างด้วยหัวใจและความตั้งใจ",

  // Quick Menu (เมนูด่วน)
  quickMenu: [
    { text: "Menu Example 1", href: "#" },
    { text: "Menu Example 2", href: "#" },
    { text: "Menu Example 3", href: "#" },
    { text: "Menu Example 4", href: "#" },
  ] as FooterLink[],

  // Expert Services (บริการที่เชี่ยวชาญ)
  expertServices: [
    { text: "Link Example 1", href: "#" },
    { text: "Link Example 2", href: "#" },
    { text: "Link Example 3", href: "#" },
    { text: "Link Example 4", href: "#" },
  ] as FooterLink[],

  // Office Info (สำนักงานใหญ่)
  officeAddress: "แขวงพญาไท เขตพญาไท กรุงเทพมหานคร 10400",
  officeEmail: "grids@microtronic.biz",
  officePhone: "065-541-9166 (09:00 - 21:00)",

  // Social Links (ติดตามเรา)
  socialLinks: [
    { name: "Facebook", href: "https://www.facebook.com/MicrotronicTH", icon: "globe" },
    { name: "GitHub", href: "https://github.com/microtronic-thailand", icon: "external-link" },
    { name: "Discord", href: "https://discord.gg/ZBu8ARCW", icon: "users" },
    { name: "Line", href: "https://lin.ee/nHRMd36", icon: "message-square" },
  ] as SocialLink[],

  // Bottom Section
  copyrightText: "© 2026 Microtronic Thailand. All rights reserved.",
  officialWebsiteText: "Official Website",
  officialWebsiteLink: "https://microtronic.biz/",
  termsOfServiceText: "Terms of Service",
  termsOfServiceLink: "https://microtronic-thailand.github.io/terms-conditions/",
  privacyPolicyText: "Privacy Policy",
  privacyPolicyLink: "https://microtronic-thailand.github.io/privacy-policy/?lang=en",
};

// Theme Mode Configuration
// Choose "dark" or "light"
export const THEME_MODE: "dark" | "light" = "dark";
