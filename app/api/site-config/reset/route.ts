import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDefaultConfig } from "@/lib/site-config";

export async function POST() {
  const cookieStore = await cookies();
  cookieStore.delete("site-config");
  
  return NextResponse.json({
    success: true,
    config: getDefaultConfig(),
  });
}
