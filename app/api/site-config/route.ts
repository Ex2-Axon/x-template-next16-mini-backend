import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDefaultConfig, type SiteConfig } from "@/lib/site-config";

// GET: Retrieve site config
export async function GET() {
  const cookieStore = await cookies();
  const savedConfig = cookieStore.get("site-config");
  const defaultConfig = getDefaultConfig();
  
  if (savedConfig) {
    try {
      const parsedConfig = JSON.parse(savedConfig.value);
      // Ensure arrays always have defaults if missing
      return NextResponse.json({
        success: true,
        config: {
          ...defaultConfig,
          ...parsedConfig,
          quickMenu: parsedConfig.quickMenu || defaultConfig.quickMenu,
          expertServices: parsedConfig.expertServices || defaultConfig.expertServices,
          socialLinks: parsedConfig.socialLinks || defaultConfig.socialLinks,
        },
      });
    } catch (error) {
      // If parsing fails, return default
    }
  }
  
  return NextResponse.json({
    success: true,
    config: defaultConfig,
  });
}

// POST: Save site config
export async function POST(request: NextRequest) {
  try {
    const newConfig = await request.json();
    
    // Validate and sanitize
    const configToSave: Partial<SiteConfig> = {};
    const defaultConfig = getDefaultConfig();
    
    // Only save valid fields
    Object.keys(newConfig).forEach(key => {
      if (key in defaultConfig) {
        (configToSave as any)[key] = newConfig[key];
      }
    });
    
    // Save to cookie (expires in 1 year)
    const cookieStore = await cookies();
    cookieStore.set("site-config", JSON.stringify(configToSave), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 365 * 24 * 60 * 60,
    });
    
    return NextResponse.json({
      success: true,
      config: { ...defaultConfig, ...configToSave },
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: "Failed to save config",
    }, { status: 500 });
  }
}
