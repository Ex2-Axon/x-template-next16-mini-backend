"use client";

import { useState } from "react";
import { Settings2, Slash, X, CheckCircle2 } from "lucide-react";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-4">
      <div className="w-full max-w-6xl rounded-4xl border border-border bg-surface/95 p-5 text-foreground shadow-2xl shadow-background/30 backdrop-blur-xl sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-primary">
              <Settings2 className="h-4 w-4" />
              Cookie Notice
            </div>
            <p className="max-w-2xl text-sm leading-6 text-muted">
              We use cookies to enhance your browsing experience, improve site functionality, and analyze traffic. You can manage preferences at any time.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsVisible(false)}
            aria-label="Close cookie banner"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/80 text-foreground transition hover:bg-background"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-flex flex-wrap items-center gap-2 text-sm text-muted">
            <span>Manage your preferences:</span>
            <button
              type="button"
              onClick={() => setIsVisible(false)}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-3 py-2 text-slate-100 transition hover:bg-background"
            >
              <Settings2 className="h-4 w-4" />
              Cookies Settings
            </button>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setIsVisible(false)}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-background"
            >
              <Slash className="h-4 w-4" />
              Reject All
            </button>
            <button
              type="button"
              onClick={() => setIsVisible(false)}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-background transition hover:bg-primary/90"
            >
              <CheckCircle2 className="h-4 w-4" />
              Accept All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
