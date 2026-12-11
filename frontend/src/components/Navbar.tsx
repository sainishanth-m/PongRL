"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutGrid,
  Gamepad2,
  BarChart3,
  GitCompare,
  Layers,
  Sliders,
  BookOpen,
  Info,
  Menu,
  X,
  Cpu,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Overview", icon: LayoutGrid },
  { href: "/gameplay", label: "Live Gameplay", icon: Gamepad2 },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/comparison", label: "Comparison", icon: GitCompare },
  { href: "/architecture", label: "Architecture", icon: Layers },
  { href: "/hyperparameters", label: "Hyperparams", icon: Sliders },
  { href: "/docs", label: "Docs", icon: BookOpen },
  { href: "/info", label: "Project Info", icon: Info },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* DESKTOP LEFT CLAY SIDEBAR (Matching Clayhub Reference) */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 flex-col justify-between clay-sidebar p-5 sticky top-6 h-[calc(100vh-3rem)]">
        <div className="space-y-6">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 px-1 group">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8beeb7] to-[#4fd18b] text-[#064e3b] font-extrabold text-lg shadow-[0_6px_14px_rgba(16,185,129,0.28),inset_0_3px_6px_rgba(255,255,255,0.75)] transition-transform group-hover:scale-105">
              P
            </div>
            <div>
              <span className="font-extrabold tracking-tight text-[#1e1b4b] text-xl block leading-none">
                PongRL
              </span>
              <span className="text-[11px] font-semibold text-indigo-900/55 tracking-wide">
                Pro Research Lab
              </span>
            </div>
          </Link>

          {/* Navigation Stack */}
          <nav className="flex flex-col gap-2.5">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 text-sm font-semibold ${
                    isActive
                      ? "clay-nav-active text-white"
                      : "clay-nav-item text-[#1e1b4b]"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? "text-white" : "text-indigo-700/80"
                    }`}
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Environment Pill (Matching Acme Corp footer badge) */}
        <div className="pt-4 mt-4 border-t border-white/60">
          <div className="clay-nav-item px-3.5 py-2.5 flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#ffb299] to-[#ff7d5e] text-white shadow-[0_4px_10px_rgba(255,125,94,0.3),inset_0_2px_4px_rgba(255,255,255,0.6)]">
              <Cpu className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#1e1b4b] truncate">ALE/Pong-v5</p>
              <p className="text-[10px] font-semibold text-emerald-700 flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                PyTorch Ready
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* MOBILE / TABLET TOP CLAY HEADER */}
      <header className="lg:hidden sticky top-3 z-50 mb-4">
        <div className="clay-sidebar px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#8beeb7] to-[#4fd18b] text-[#064e3b] font-extrabold text-sm shadow-[0_4px_10px_rgba(16,185,129,0.28),inset_0_2px_4px_rgba(255,255,255,0.75)]">
              P
            </div>
            <span className="font-extrabold tracking-tight text-[#1e1b4b] text-lg">
              PongRL Pro
            </span>
          </Link>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="clay-btn-white h-9 w-9 flex items-center justify-center rounded-xl text-[#1e1b4b]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="mt-2 clay-sidebar p-3 grid grid-cols-2 gap-2 animate-in slide-in-from-top-2">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2 px-3 py-2.5 text-xs font-semibold ${
                    isActive
                      ? "clay-nav-active text-white"
                      : "clay-nav-item text-[#1e1b4b]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        )}
      </header>
    </>
  );
}
