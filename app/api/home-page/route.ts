import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { homePageConfig as defaultHomePageConfig } from "@/lib/home_page";

// GET: Retrieve home page config
export async function GET() {
  const cookieStore = await cookies();
  const savedConfig = cookieStore.get("home-page-config");

  if (savedConfig) {
    try {
      const parsedConfig = JSON.parse(savedConfig.value);
      return NextResponse.json({
        success: true,
        config: {
          ...defaultHomePageConfig,
          ...parsedConfig
        }
      });
    } catch (error) {
      // Fall through to default
    }
  }

  return NextResponse.json({
    success: true,
    config: defaultHomePageConfig
  });
}

// POST: Save home page config
export async function POST(request: NextRequest) {
  try {
    const newConfig = await request.json();
    const cookieStore = await cookies();
    const cookieValue = JSON.stringify(newConfig);
    cookieStore.set("home-page-config", cookieValue, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 365 * 24 * 60 * 60
    });
    return NextResponse.json({
      success: true,
      config: { ...defaultHomePageConfig, ...newConfig }
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: "Failed to save configuration"
    }, { status: 500 });
  }
}