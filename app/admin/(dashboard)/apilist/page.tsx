import { requireAuth } from "@/lib/auth";
import { Link2, Shield } from "lucide-react";

export default async function ApiList() {
  await requireAuth();

  const apis = [
    {
      path: "/api/auth/login",
      method: "POST",
      description: "Authenticate super admin",
      protected: false,
    },
    {
      path: "/api/auth/logout",
      method: "POST",
      description: "Logout current admin",
      protected: true,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">API List</h1>
        <p className="text-muted">Available API endpoints</p>
      </div>

      <div className="space-y-4">
        {apis.map((api, index) => (
          <div
            key={index}
            className="bg-surface border border-border rounded-xl p-5 hover:border-border/80 transition-all"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      api.method === "POST"
                        ? "bg-blue-500/10 text-blue-400"
                        : "bg-green-500/10 text-green-400"
                    }`}
                  >
                    {api.method}
                  </span>
                  <code className="text-foreground font-mono text-sm">{api.path}</code>
                </div>
                {api.protected && (
                  <div className="flex items-center gap-1 text-amber-400">
                    <Shield className="w-4 h-4" />
                    <span className="text-xs">Protected</span>
                  </div>
                )}
              </div>
              <p className="text-muted text-sm">{api.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-surface border border-border rounded-xl p-5 mt-8">
        <h2 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
          <Link2 className="w-5 h-5" />
          Usage Notes
        </h2>
        <ul className="text-muted text-sm space-y-2 list-disc list-inside">
          <li>Protected endpoints require an active admin session</li>
          <li>Session cookies expire after 7 days</li>
          <li>Credentials are stored in environment variables</li>
        </ul>
      </div>
    </div>
  );
}
