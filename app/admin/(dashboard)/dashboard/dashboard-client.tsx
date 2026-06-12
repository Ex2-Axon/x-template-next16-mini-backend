"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Settings, Sparkles, FileText, Layers, Save, RotateCcw, LayoutDashboard, Users, Activity, ShieldCheck } from "lucide-react";
import type { SiteConfig } from "@/lib/site-config";
import { homePageConfig as defaultHomePageConfig } from "@/lib/home_page";

type HomePageConfig = typeof defaultHomePageConfig;

const tabs = [
  { id: "site-config", label: "Site Config", icon: Settings },
  { id: "quick-menu", label: "Quick Menu", icon: FileText },
  { id: "expert-services", label: "Expert Services", icon: FileText },
  { id: "home-page", label: "Home Page", icon: Layers },
];

export default function DashboardClient() {
  const [activeTab, setActiveTab] = useState("site-config");
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [homePageConfig, setHomePageConfig] = useState<HomePageConfig | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Fetch config on load
  useEffect(() => {
    Promise.all([
      fetch("/api/site-config").then(res => res.json()),
      fetch("/api/home-page").then(res => res.json())
    ]).then(([siteData, homePageData]) => {
      if (siteData.success) {
        setConfig({
          ...siteData.config,
          quickMenu: siteData.config.quickMenu || [],
          expertServices: siteData.config.expertServices || [],
          socialLinks: siteData.config.socialLinks || [],
        });
      }
      if (homePageData.success) {
        setHomePageConfig(homePageData.config);
      }
    }).catch(err => console.error(err))
      .finally(() => setIsLoading(false));
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    setMessage(null);
    try {
      if (activeTab === "home-page" && homePageConfig) {
        const response = await fetch("/api/home-page", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(homePageConfig),
        });
        const data = await response.json();
        if (data.success) {
          setHomePageConfig(data.config);
          setMessage({ type: "success", text: "Home page content saved successfully!" });
        } else {
          throw new Error(data.message);
        }
      } else if (config) {
        const response = await fetch("/api/site-config", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(config),
        });
        const data = await response.json();
        if (data.success) {
          setConfig(data.config);
          setMessage({ type: "success", text: "Site configuration saved successfully!" });
        } else {
          throw new Error(data.message);
        }
      }
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      setMessage({ type: "error", text: "Failed to save configuration" });
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    if (activeTab === "home-page") {
      fetch("/api/home-page/reset", { method: "POST" })
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setHomePageConfig(data.config);
            setMessage({ type: "success", text: "Home page content reset to defaults!" });
            setTimeout(() => setMessage(null), 3000);
          }
        });
    } else {
      fetch("/api/site-config/reset", { method: "POST" })
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setConfig(data.config);
            setMessage({ type: "success", text: "Site configuration reset to defaults!" });
            setTimeout(() => setMessage(null), 3000);
          }
        });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-muted">Loading...</div>
      </div>
    );
  }

  if (!config || !homePageConfig) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-muted">Error loading configuration</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-muted">Manage your site configuration and content</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 bg-background border border-border text-muted hover:text-foreground rounded-lg transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-background font-medium rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="w-4 h-4" />
            {isSaving ? "Saving..." : "Save All"}
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-surface border border-border rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <LayoutDashboard className="w-6 h-6 text-primary" />
            </div>
          </div>
          <p className="text-3xl font-bold text-foreground mb-1">1</p>
          <p className="text-muted text-sm">Super Admin</p>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-secondary" />
            </div>
          </div>
          <p className="text-3xl font-bold text-foreground mb-1">0</p>
          <p className="text-muted text-sm">API Requests</p>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
              <Activity className="w-6 h-6 text-accent" />
            </div>
          </div>
          <p className="text-3xl font-bold text-foreground mb-1">0</p>
          <p className="text-muted text-sm">Active Sessions</p>
        </div>

        <Link href="/terms-and-safety" className="block bg-surface border border-border rounded-2xl p-6 hover:border-primary/50 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-green-500" />
            </div>
          </div>
          <p className="text-3xl font-bold text-foreground mb-1">Secure</p>
          <p className="text-muted text-sm">System Status</p>
        </Link>
      </div>

      {message && (
        <div className={`flex items-center gap-2 px-4 py-3 rounded-lg ${
          message.type === "success" ? "bg-green-500/10 border border-green-500/20 text-green-400" : "bg-red-500/10 border border-red-500/20 text-red-400"
        }`}>
          {message.type === "success" ? <Save className="w-4 h-4" /> : <Settings className="w-4 h-4" />}
          <span>{message.text}</span>
        </div>
      )}

      {/* Tab Navigation */}
      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        <div className="border-b border-border">
          <nav className="flex overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-5 py-3 text-sm font-medium transition-colors whitespace-nowrap border-b-2 ${
                    activeTab === tab.id
                      ? "text-primary border-primary"
                      : "text-muted border-transparent hover:text-foreground hover:border-border"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === "site-config" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <h2 className="text-xl font-semibold text-foreground mb-4">Site Configuration</h2>
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-muted">Site Title</label>
                  <input
                    type="text"
                    value={config.siteTitle}
                    onChange={(e) => setConfig({ ...config, siteTitle: e.target.value })}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-muted">Site Description</label>
                  <input
                    type="text"
                    value={config.siteDescription}
                    onChange={(e) => setConfig({ ...config, siteDescription: e.target.value })}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-muted">Contact Email</label>
                  <input
                    type="email"
                    value={config.contactEmail}
                    onChange={(e) => setConfig({ ...config, contactEmail: e.target.value })}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-muted">Theme Mode</label>
                  <select
                    value={config.themeMode}
                    onChange={(e) => setConfig({ ...config, themeMode: e.target.value as "dark" | "light" })}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                  >
                    <option value="dark">Dark Mode</option>
                    <option value="light">Light Mode</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-border">
                <div className="md:col-span-2">
                  <h2 className="text-xl font-semibold text-foreground mb-4">Brand Configuration</h2>
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-muted">Brand Name</label>
                  <input
                    type="text"
                    value={config.brandName}
                    onChange={(e) => setConfig({ ...config, brandName: e.target.value })}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-muted">Brand Tagline</label>
                  <input
                    type="text"
                    value={config.brandTagline}
                    onChange={(e) => setConfig({ ...config, brandTagline: e.target.value })}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm text-muted">Brand Description</label>
                  <textarea
                    rows={2}
                    value={config.brandDescription}
                    onChange={(e) => setConfig({ ...config, brandDescription: e.target.value })}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-muted">Brand Note</label>
                  <input
                    type="text"
                    value={config.brandNote}
                    onChange={(e) => setConfig({ ...config, brandNote: e.target.value })}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-muted">Sales Badge Text</label>
                  <input
                    type="text"
                    value={config.salesBadgeText}
                    onChange={(e) => setConfig({ ...config, salesBadgeText: e.target.value })}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-muted">Donate Button Text</label>
                  <input
                    type="text"
                    value={config.donateButtonText}
                    onChange={(e) => setConfig({ ...config, donateButtonText: e.target.value })}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-muted">Donate Button Link</label>
                  <input
                    type="url"
                    value={config.donateButtonLink}
                    onChange={(e) => setConfig({ ...config, donateButtonLink: e.target.value })}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-border">
                <div className="md:col-span-2">
                  <h2 className="text-xl font-semibold text-foreground mb-4">Office Configuration</h2>
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-muted">Office Address</label>
                  <input
                    type="text"
                    value={config.officeAddress}
                    onChange={(e) => setConfig({ ...config, officeAddress: e.target.value })}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-muted">Office Phone</label>
                  <input
                    type="tel"
                    value={config.officePhone}
                    onChange={(e) => setConfig({ ...config, officePhone: e.target.value })}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "quick-menu" && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground mb-4">Quick Menu</h2>
              <div className="space-y-4">
                {config.quickMenu.map((item, index) => (
                  <div key={index} className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <label className="text-sm text-muted">Text {index + 1}</label>
                      <input
                        type="text"
                        value={item.text}
                        onChange={(e) => {
                          const newQuickMenu = [...config.quickMenu];
                          newQuickMenu[index] = { ...item, text: e.target.value };
                          setConfig({ ...config, quickMenu: newQuickMenu });
                        }}
                        className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-muted">Link {index + 1}</label>
                      <input
                        type="text"
                        value={item.href}
                        onChange={(e) => {
                          const newQuickMenu = [...config.quickMenu];
                          newQuickMenu[index] = { ...item, href: e.target.value };
                          setConfig({ ...config, quickMenu: newQuickMenu });
                        }}
                        className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "expert-services" && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground mb-4">Expert Services</h2>
              <div className="space-y-4">
                {config.expertServices.map((item, index) => (
                  <div key={index} className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <label className="text-sm text-muted">Text {index + 1}</label>
                      <input
                        type="text"
                        value={item.text}
                        onChange={(e) => {
                          const newExpertServices = [...config.expertServices];
                          newExpertServices[index] = { ...item, text: e.target.value };
                          setConfig({ ...config, expertServices: newExpertServices });
                        }}
                        className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-muted">Link {index + 1}</label>
                      <input
                        type="text"
                        value={item.href}
                        onChange={(e) => {
                          const newExpertServices = [...config.expertServices];
                          newExpertServices[index] = { ...item, href: e.target.value };
                          setConfig({ ...config, expertServices: newExpertServices });
                        }}
                        className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "home-page" && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">Home Page Content</h2>

              {/* Hero Section Box */}
              <div className="bg-background border border-border rounded-xl p-6">
                <h3 className="text-lg font-medium text-foreground mb-4">Hero Section</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm text-muted">Hero Title</label>
                    <input
                      type="text"
                      value={homePageConfig.hero.title}
                      onChange={(e) => setHomePageConfig({
                        ...homePageConfig,
                        hero: { ...homePageConfig.hero, title: e.target.value }
                      })}
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-muted">Hero Description</label>
                    <textarea
                      rows={3}
                      value={homePageConfig.hero.description}
                      onChange={(e) => setHomePageConfig({
                        ...homePageConfig,
                        hero: { ...homePageConfig.hero, description: e.target.value }
                      })}
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* comSection1 Box */}
              <div className="bg-background border border-border rounded-xl p-6">
                <h3 className="text-lg font-medium text-foreground mb-4">comSection1</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm text-muted">Section Title</label>
                    <input
                      type="text"
                      value={homePageConfig.comSection1.title}
                      onChange={(e) => setHomePageConfig({
                        ...homePageConfig,
                        comSection1: { ...homePageConfig.comSection1, title: e.target.value }
                      })}
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-muted">Section Description</label>
                    <textarea
                      rows={2}
                      value={homePageConfig.comSection1.description}
                      onChange={(e) => setHomePageConfig({
                        ...homePageConfig,
                        comSection1: { ...homePageConfig.comSection1, description: e.target.value }
                      })}
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* comSection2 Box */}
              <div className="bg-background border border-border rounded-xl p-6">
                <h3 className="text-lg font-medium text-foreground mb-4">comSection2</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm text-muted">Section Title</label>
                    <input
                      type="text"
                      value={homePageConfig.comSection2.title}
                      onChange={(e) => setHomePageConfig({
                        ...homePageConfig,
                        comSection2: { ...homePageConfig.comSection2, title: e.target.value }
                      })}
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-muted">Section Description</label>
                    <textarea
                      rows={2}
                      value={homePageConfig.comSection2.description}
                      onChange={(e) => setHomePageConfig({
                        ...homePageConfig,
                        comSection2: { ...homePageConfig.comSection2, description: e.target.value }
                      })}
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* comSection3 Box */}
              <div className="bg-background border border-border rounded-xl p-6">
                <h3 className="text-lg font-medium text-foreground mb-4">comSection3</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm text-muted">Section Title</label>
                    <input
                      type="text"
                      value={homePageConfig.comSection3.title}
                      onChange={(e) => setHomePageConfig({
                        ...homePageConfig,
                        comSection3: { ...homePageConfig.comSection3, title: e.target.value }
                      })}
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-muted">Section Description</label>
                    <textarea
                      rows={2}
                      value={homePageConfig.comSection3.description}
                      onChange={(e) => setHomePageConfig({
                        ...homePageConfig,
                        comSection3: { ...homePageConfig.comSection3, description: e.target.value }
                      })}
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary resize-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
