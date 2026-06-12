import Image from "next/image";
import { Award } from "lucide-react";
import { cookies } from "next/headers";
import { getDefaultConfig, type SiteConfig } from "@/lib/site-config";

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

export default async function BrandNavbar() {
  const config = await getSiteConfig();
  
  return (
    <nav className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur-xl px-4 sm:px-6 py-3 sm:py-4">
      <div className="mx-auto flex flex-wrap items-center justify-between gap-4 max-w-7xl">
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Logo */}
          <div className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-3xl bg-linear-to-br from-accent via-secondary to-purple-500 shadow-[0_0_20px_rgba(245,158,11,0.25)]">
            <Image
              src="/globe.svg"
              alt={config.siteTitle}
              width={32}
              height={32}
              className="w-4 h-4 sm:w-5 sm:h-5"
            />
          </div>
          
          {/* Website Name & Tagline */}
          <div>
            <p className="text-sm sm:text-base font-black tracking-[0.15em] sm:tracking-[0.18em] text-transparent bg-linear-to-r from-accent via-secondary to-purple-400 bg-clip-text">
              {config.siteTitle}
            </p>
            <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] sm:tracking-[0.35em] text-muted">
              {config.siteDescription}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-xs text-muted">
          {/* Sales Badge */}
          <div className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-surface/70 px-3 sm:px-4 py-1.5 sm:py-2 text-foreground">
            <Award className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-accent" />
            <span className="hidden sm:inline">{config.salesBadgeText}</span>
            <span className="sm:hidden">1.8B THB</span>
          </div>
          
          {/* Donate Button */}
          <a
            href={config.donateButtonLink}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-accent/20 bg-accent/10 px-3 sm:px-4 py-1.5 sm:py-2 text-accent transition hover:bg-accent/20 hover:text-primary whitespace-nowrap"
          >
            <span className="hidden sm:inline">{config.donateButtonText}</span>
            <span className="sm:hidden">Donate</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
