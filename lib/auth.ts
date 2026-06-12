import { cookies } from "next/headers";
import { redirect } from "next/navigation";

interface Session {
  user: {
    email: string;
    role: "superadmin";
  };
  expires: number;
}

export async function getSession(): Promise<Session | null> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("admin_session");

  if (!sessionCookie) {
    return null;
  }

  try {
    const session: Session = JSON.parse(sessionCookie.value);

    // Check if session is expired
    if (session.expires < Date.now()) {
      return null;
    }

    return session;
  } catch (error) {
    return null;
  }
}

export async function requireAuth() {
  const session = await getSession();

  if (!session) {
    redirect("/admin");
  }

  return session;
}
