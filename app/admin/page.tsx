import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import LoginClient from "./login-client";

export default async function AdminLoginPage() {
  const session = await getSession();

  if (session) {
    redirect("/admin/dashboard");
  }

  return <LoginClient />;
}

