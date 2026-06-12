import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { homePageConfig as defaultHomePageConfig } from "@/lib/home_page";

export async function POST() {
  const cookieStore = await cookies();
  cookieStore.delete("home-page-config");
  return NextResponse.json({
    success: true,
    config: defaultHomePageConfig
  });
}