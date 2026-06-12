import { requireAuth } from "@/lib/auth";
import { logout } from "./actions";
import { LayoutDashboard, List, LogOut, Home } from "lucide-react";
import Link from "next/link";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAuth();

  return (
    <div className="min-h-screen">
      {/* Admin Header */}
      <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur border-b border-border px-4 sm:px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-muted hover:text-foreground transition-colors">
              <Home className="w-5 h-5" />
            </Link>
            <span className="text-lg font-bold text-foreground">Admin Panel</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-muted">
              Logged in as <span className="text-foreground font-medium">{session.user.email}</span>
            </span>
            <form action={logout}>
              <button
                type="submit"
                className="flex items-center gap-2 px-3 py-2 text-sm text-muted hover:text-red-400 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Admin Navigation */}
        <nav className="flex gap-2 mb-8 overflow-x-auto pb-2">
          <Link
            href="/admin/dashboard"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface text-foreground font-medium border border-border hover:bg-border/50 transition-all"
          >
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </Link>
          <Link
            href="/admin/apilist"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-muted hover:text-foreground hover:bg-surface border border-transparent hover:border-border transition-all"
          >
            <List className="w-4 h-4" />
            API List
          </Link>
        </nav>

        {/* Page Content */}
        {children}
      </div>
    </div>
  );
}
