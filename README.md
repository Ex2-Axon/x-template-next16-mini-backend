# Axon Mini Backend v1

## 📊 Badges

[![Next.js](https://img.shields.io/badge/Next.js-16.2.7-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-blue?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-12.40.0-purple?style=flat-square&logo=framer)](https://www.framer.com/motion/)
[![Lucide](https://img.shields.io/badge/Lucide%20React-1.17.0-white?style=flat-square&logo=lucide)](https://lucide.dev/)
[![pnpm](https://img.shields.io/badge/pnpm-%5E%20latest-0066CC?style=flat-square&logo=pnpm)](https://pnpm.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-%5E5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-Open%20Source-green?style=flat-square)](LICENSE)
[![Microtronic Thailand](https://img.shields.io/badge/By-Microtronic%20Thailand-ff6b6b?style=flat-square)](https://microtronic.biz/)

## 📋 Project Overview

Axon Mini Backend v1 เป็น Template Next.js 16 ที่ออกแบบมาสำหรับสร้างเว็บไซต์ที่ทันสมัย รวดเร็ว และพร้อมใช้งานใน Production โดยมีฟีเจอร์ต่างๆ ที่ครอบคลุมตั้งแต่ UI/UX ที่สวยงาม จนถึงการจัดการ Configuration และ Admin Dashboard

โครงสร้างของโปรเจกต์นี้:
- ใช้ **App Router** เท่านั้น (ไม่ใช้ Legacy `src/` หรือ `pages/`)
- ใช้ **TypeScript** สำหรับ Type Safety
- ใช้ **Tailwind CSS v4** สำหรับ Styling
- ใช้ **Framer Motion** สำหรับ Animation
- ใช้ **Lucide React** สำหรับ Icons
- ใช้ **pnpm** เป็น Package Manager

---

## ✨ Key Features

1. **🎨 Responsive Mobile-First Design**
   - ออกแบบโดยอาศัยหลัก Mobile First
   - รองรับทุกขนาดหน้าจอ (Mobile, Tablet, Desktop)
   - ใช้ Tailwind CSS v4 ที่ทันสมัย

2. **🏠 Dynamic Home Page with Configurable Content**
   - Components แยกชัดเจน (`HeroSection`, `FeaturesSection`, `StatsSection`, `CtaSection`)
   - สามารถแก้ไขเนื้อหาในหน้าแรกได้จาก **Admin Dashboard** → **Home Page**
   - เนื้อหาจัดเก็บใน `lib/home_page.ts` และสามารถบันทึก/เรียกคืนค่าได้ผ่าน Cookies

3. **📊 Admin Dashboard**
   - จัดการ Site Configuration (ชื่อเว็บ, คำอธิบาย, social links, etc.)
   - จัดการ Quick Menu
   - จัดการ Expert Services
   - จัดการเนื้อหา Home Page (Hero, Features, CTA)
   - Reset ค่า config ได้

4. **🔒 Terms & Safety Page**
   - เงื่อนไขการใช้งาน
   - ข้อมูลลิขสิทธิ์
   - ข้อกำหนดความปลอดภัย
   - การปฏิเสทความรับผิดชอบ

5. **🍪 Cookie Banner**
   - แสดง Cookie Banner ที่ด้านล่างของหน้าจอเสมอ
   - ปุ่ม Accept All, Reject All, และ Cookies Settings

6. **🎬 Smooth Animations with Framer Motion**
   - Animations ที่ลื่นไหล
   - Micro-interactions ที่ทันสมัย
   - Hover effects ที่สวยงาม

7. **📦 Component Architecture**
   - Components แยกชัดเจนใน `app/components/`
   - Server Components และ Client Components แยกกันอย่างเหมาะสม
   - Props-based (ไม่ใช้ Context สำหรับ config)

8. **⚡ Performance Optimized**
   - ใช้ Turbopack (Next.js 16)
   - Type Safety สูง
   - Code ที่สะอาดและมีระเบียบ

---

## 📦 Libraries & Tools

| Library / Tool          | Version       | Description                                                                 |
|-------------------------|---------------|-----------------------------------------------------------------------------|
| `next`                  | 16.2.7        | Next.js (App Router, Turbopack)                                             |
| `react`                 | 19.2.4        | React (latest)                                                              |
| `react-dom`             | 19.2.4        | React DOM                                                                   |
| `tailwindcss`           | ^4.0.0        | Tailwind CSS v4                                                             |
| `framer-motion`         | 12.40.0       | Animations & transitions                                                    |
| `lucide-react`          | ^1.17.0       | Beautiful, consistent icons                                                 |
| `typescript`            | ^5            | TypeScript (type safety)                                                    |
| `pnpm`                  | latest        | Package manager (fast & efficient)                                          |

---

## 🎯 Preview

![Axon Mini Backend v1](./screenshot.png)

---

## 🚀 Getting Started

### 1. Install Dependencies
ใช้ **pnpm** เท่านั้น! ห้ามใช้ npm หรือ yarn:
```bash
pnpm install
```

### 2. Run Development Server
```bash
pnpm dev
```
เปิด [http://localhost:3000](http://localhost:3000) เพื่อดูผล

### 3. Build for Production
```bash
pnpm build
```

### 4. Start Production Server
```bash
pnpm start
```

### 5. Run Linting
```bash
pnpm lint
```

---

## 📁 App Structure

```
x-template-next16-mini-backend/
├── app/
│   ├── admin/
│   │   ├── (dashboard)/
│   │   │   └── dashboard/
│   │   │       ├── page.tsx               (Dashboard server page)
│   │   │       └── dashboard-client.tsx   (Dashboard client component)
│   │   ├── apilist/
│   │   │   └── page.tsx
│   │   └── page.tsx                       (Admin login page)
│   ├── components/
│   │   ├── HeroSection.tsx                (Hero component)
│   │   ├── FeaturesSection.tsx            (Features component)
│   │   ├── StatsSection.tsx               (Stats component)
│   │   ├── CtaSection.tsx                 (CTA component)
│   │   └── ... (other components)
│   ├── terms-and-safety/
│   │   └── page.tsx                       (Terms & Safety page)
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts
│   │   │   └── logout/route.ts
│   │   ├── site-config/
│   │   │   ├── route.ts
│   │   │   └── reset/route.ts
│   │   └── home-page/
│   │       ├── route.ts
│   │       └── reset/route.ts
│   ├── page.tsx                           (Home page)
│   ├── layout.tsx                         (Root layout)
│   └── globals.css                        (Global styles & Tailwind theme)
├── lib/
│   ├── config.ts                          (Base site config)
│   ├── site-config.ts                     (Site config wrapper)
│   └── home_page.ts                       (Home page config)
├── .github/
│   └── workflows/
│       └── screenshot.yml
├── github_update.py
├── screenshot.js
├── AGENTS.MD
├── next.config.ts
├── tsconfig.json
├── tailwind.config.ts
├── package.json
└── pnpm-lock.yaml
```

---

## 📝 Key Config Files

- `app/globals.css`: Tailwind theme & global styles
- `lib/config.ts`: Base configuration
- `lib/site-config.ts`: Site config wrapper
- `lib/home_page.ts`: Home page content config
- `AGENTS.MD`: AI agent rules & guidelines for this project

---

## 📸 Screenshot Automation

This repo includes a ready-to-use screenshot script using Playwright. It captures the live page and saves it to `screenshot.png`.

Run locally with:
```bash
pnpm install
node screenshot.js https://{your-deployment-url}.vercel.app screenshot.png
```

Or use the package script:
```bash
pnpm screenshot
```

If you want to target a different URL, pass it as the first argument:
```bash
node screenshot.js https://{your-deployment-url}.vercel.app output.png
```

This also supports CI automation by setting the `SCREENSHOT_URL` environment variable.

### GitHub Actions Artifact Workflow

A workflow file is included at `.github/workflows/screenshot.yml` that will:
- install dependencies with `pnpm`
- install Playwright Chromium
- capture the screenshot from the configured deployment URL
- upload the screenshot as a workflow artifact

You can configure the deployment URL with a repository secret named `SCREENSHOT_URL`.

---

## 🌐 Deployment

Deploy this app on Vercel or any platform that supports Next.js 16 applications.

For Vercel, follow the official guide: https://nextjs.org/docs/app/building-your-application/deploying

---

## 📌 Related Links

- [Micro Donate & Payment](https://microtronic-thailand.github.io/micro-payment/)
- [Microtronic Thailand](https://microtronic.biz/)
- [Privacy Policy](https://microtronic-thailand.github.io/privacy-policy/?lang=en)
- [Terms of Service](https://microtronic-thailand.github.io/terms-conditions/)
- [Facebook Page](https://www.facebook.com/MicrotronicTH)
- [GitHub](https://github.com/microtronic-thailand)
- [Discord Server](https://discord.gg/ZBu8ARCW)
- [@Line](https://lin.ee/nHRMd36)
- [Email: grids@microtronic.biz](mailto:grids@microtronic.biz)

---

## 📄 License

© 2026 Microtronic Thailand. All Rights Reserved.
Open Source Project.
