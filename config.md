# Project Configuration

## Overview
This is a Next.js 16 template project with Tailwind CSS v4.

## Tech Stack
- **Framework**: Next.js 16.2.7
- **UI Library**: React 19.2.4
- **Styling**: Tailwind CSS v4
- **Package Manager**: pnpm
- **Language**: TypeScript

## Project Structure
- Uses App Router (no src/ folder)
- Root app/ directory
- No middleware allowed (use proxy instead)

## Available Scripts
```bash
pnpm dev      # Start development server
pnpm build    # Build for production
pnpm start    # Start production server
pnpm lint     # Run ESLint
```

## Brand Configuration (Navbar)
```javascript
// config.ts
const BRAND_CONFIG = {
  // Logo
  logoImageUrl: "/globe.svg", // You can change this to your own logo path
  
  // Website Name & Tagline
  websiteName: "VARISARA AURA",
  websiteTagline: "Aura Luxe Real Estate",
  
  // Sales Badge
  salesBadgeText: "ยอดขายกว่า 1.8 หมื่นล้านบาท",
  
  // Donate Button
  donateButtonText: "Micro Donate & Payment",
  donateButtonLink: "https://microtronic-thailand.github.io/micro-payment/",
};
```

## Footer Configuration
```javascript
// config.ts
const FOOTER_CONFIG = {
  // Brand Section
  brandName: "Axon Pastel Hub",
  brandTagline: "Premium pastel broker",
  brandDescription: "บริการนายหน้าพาสเทลในสไตล์น่ารักสดใส ให้ทุกความกังวลของคุณสลายไปด้วยการประสานงานที่มีมาตรฐานและถูกต้องตามกฎหมาย",
  brandNote: "สร้างด้วยหัวใจและความตั้งใจ",
  
  // Quick Menu (เมนูด่วน)
  quickMenu: [
    { text: "Menu Example 1", href: "#" },
    { text: "Menu Example 2", href: "#" },
    { text: "Menu Example 3", href: "#" },
    { text: "Menu Example 4", href: "#" },
  ],
  
  // Expert Services (บริการที่เชี่ยวชาญ)
  expertServices: [
    { text: "Service Example 1", href: "#" },
    { text: "Service Example 2", href: "#" },
    { text: "Service Example 3", href: "#" },
    { text: "Service Example 4", href: "#" },
  ],
  
  // Office Info (สำนักงานใหญ่)
  officeAddress: "แขวงพญาไท เขตพญาไท กรุงเทพมหานคร 10400",
  officeEmail: "grids@microtronic.biz",
  officePhone: "065-541-9166 (09:00 - 21:00)",
  
  // Social Links (ติดตามเรา) - keep existing links from AGENTS.md
  socialLinks: [
    { name: "Facebook", href: "https://www.facebook.com/MicrotronicTH", icon: "globe" },
    { name: "GitHub", href: "https://github.com/microtronic-thailand", icon: "external-link" },
    { name: "Discord", href: "https://discord.gg/ZBu8ARCW", icon: "users" },
    { name: "Line", href: "https://lin.ee/nHRMd36", icon: "message-square" },
  ],
  
  // Bottom Section
  copyrightText: "© 2026 Microtronic Thailand. All rights reserved.",
  officialWebsiteText: "Official Website",
  officialWebsiteLink: "https://microtronic.biz/",
  termsOfServiceText: "Terms of Service",
  termsOfServiceLink: "https://microtronic-thailand.github.io/terms-conditions/",
  privacyPolicyText: "Privacy Policy",
  privacyPolicyLink: "https://microtronic-thailand.github.io/privacy-policy/?lang=en",
};
```

## Theme Mode Configuration
```javascript
// config.ts
// Choose "dark" or "light"
const THEME_MODE = "dark";
```
