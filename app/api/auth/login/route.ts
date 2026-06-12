import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

// In a real app, you should use a secure random string for the secret
const SESSION_SECRET = process.env.SESSION_SECRET || "your-secret-key-change-this-in-production";
const SUPERADMIN_EMAIL = process.env.SUPERADMIN_EMAIL;
const SUPERADMIN_PASSWORD = process.env.SUPERADMIN_PASSWORD;

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    // Validate credentials
    if (email === SUPERADMIN_EMAIL && password === SUPERADMIN_PASSWORD) {
      // Create session (in a real app, you'd use JWT or a proper session store)
      const session = {
        user: {
          email: SUPERADMIN_EMAIL,
          role: "superadmin",
        },
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
      };

      // Set cookie
      const cookieStore = await cookies();
      cookieStore.set("admin_session", JSON.stringify(session), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/admin",
        maxAge: 7 * 24 * 60 * 60, // 7 days
      });

      return NextResponse.json({ success: true, user: session.user });
    } else {
      return NextResponse.json({ success: false, message: "Invalid credentials" }, { status: 401 });
    }
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 });
  }
}
