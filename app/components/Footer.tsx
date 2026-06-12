import { Heart, Mail, MapPin, MessageSquare, Phone, Sparkles, ExternalLink, Globe, Users } from "lucide-react";
import { cookies } from "next/headers";
import { getDefaultConfig, type SiteConfig } from "@/lib/site-config";

const getIcon = (iconName: string) => {
  switch (iconName) {
    case "globe":
      return <Globe className="h-4 w-4" />;
    case "external-link":
      return <ExternalLink className="h-4 w-4" />;
    case "users":
      return <Users className="h-4 w-4" />;
    case "message-square":
      return <MessageSquare className="h-4 w-4" />;
    default:
      return <Globe className="h-4 w-4" />;
  }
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

export default async function Footer() {
  const config = await getSiteConfig();
  
  return (
    <footer className="bg-background text-foreground pt-12 sm:pt-16 pb-8 sm:pb-10 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-10 sm:mb-12">
          {/* Brand Section */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-4">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-3xl bg-linear-to-tr from-secondary to-primary text-white shadow-lg shadow-secondary/20">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-lg font-bold text-foreground">{config.brandName}</p>
                <p className="text-xs text-muted uppercase tracking-[0.32em]">{config.brandTagline}</p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-muted">
              {config.brandDescription}
            </p>
            <div className="flex items-center gap-2 text-xs text-muted">
              <Heart className="h-4 w-4 text-secondary" />
              <span className="font-semibold">{config.brandNote}</span>
            </div>
          </div>

          {/* Quick Menu */}
          <div>
            <h3 className="text-sm font-black text-foreground uppercase tracking-widest mb-4">เมนูด่วน</h3>
            <ul className="space-y-2 text-xs text-muted">
              {config.quickMenu.map((item, index) => (
                <li key={index}>
                  <a href={item.href} className="hover:text-secondary transition-colors">{item.text}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Expert Services */}
          <div>
            <h3 className="text-sm font-black text-foreground uppercase tracking-widest mb-4">บริการที่เชี่ยวชาญ</h3>
            <ul className="space-y-2 text-xs text-muted">
              {config.expertServices.map((item, index) => (
                <li key={index}>
                  <a href={item.href} className="hover:text-secondary transition-colors">{item.text}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Office Info & Social */}
          <div className="space-y-3 text-xs text-muted">
            <h3 className="text-sm font-black text-foreground uppercase tracking-widest mb-4">สำนักงานใหญ่</h3>
            <div className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-secondary shrink-0" />
              <span>{config.officeAddress}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-primary shrink-0" />
              <a href={`mailto:${config.contactEmail}`} className="hover:text-primary transition-colors">{config.contactEmail}</a>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-accent shrink-0" />
              <span>{config.officePhone}</span>
            </div>
            <div className="mt-4">
              <h4 className="text-xs font-bold text-foreground uppercase tracking-widest mb-3">ติดตามเรา</h4>
              <div className="flex items-center gap-3">
                {config.socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-surface/70 text-muted transition hover:bg-primary hover:text-white"
                    title={social.name}
                  >
                    {getIcon(social.icon)}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-6 sm:pt-8 border-t border-border text-[10px] sm:text-[11px] text-muted flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <p>© 2026 Microtronic Thailand. All rights reserved.</p>
            <a
              href="https://microtronic.biz/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary transition-colors underline"
            >
              Official Website
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a href="https://microtronic-thailand.github.io/terms-conditions/" className="hover:underline hover:text-primary transition-colors">Terms of Service</a>
            <a href="https://microtronic-thailand.github.io/privacy-policy/?lang=en" className="hover:underline hover:text-primary transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
