// src/features/layout/AppHeader.jsx
import React from "react";

/**
 * Dashboard header:
 * - Left: sidebar toggle + page title
 * - Center: search bar
 * - Right: actions + user avatar
 */
export default function AppHeader({
  onToggleSidebar,
  isSidebarCollapsed,
  user,
}) {
  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      {/* Left: toggle + title */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="flex flex-col justify-center gap-[3px] h-9 w-9 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 active:scale-95 transition transform"
        >
          {/* Simple hamburger icon using divs (no extra lib) */}
          <span className="mx-auto h-0.5 w-4 rounded-full bg-slate-200" />
          <span className="mx-auto h-0.5 w-4 rounded-full bg-slate-200" />
          <span className="mx-auto h-0.5 w-4 rounded-full bg-slate-200" />
        </button>
        <div className="flex flex-col">
          <span className="text-sm md:text-base font-semibold text-slate-50">
            {isSidebarCollapsed ? "Data Admin" : "Welcome back,"}{" "}
            {!isSidebarCollapsed && (user?.username || "Admin")}!
          </span>
          <span className="text-[11px] text-slate-400">
            Track, manage and forecast your API usage.
          </span>
        </div>
      </div>

      {/* Center: search bar */}
      <div className="hidden md:flex flex-1 max-w-md mx-6">
        <div className="relative w-full">
          <input
            type="text"
            placeholder="Search..."
            className="w-full bg-slate-900 border border-slate-700 rounded-2xl pl-9 pr-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/70 focus:border-sky-500/70"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[11px] text-slate-500">
            🔍
          </span>
        </div>
      </div>

      {/* Right: actions */}
      <div className="flex items-center gap-3">
        <button className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-xl text-[11px] font-medium bg-slate-900 border border-slate-700 hover:bg-slate-800 text-slate-100">
          Generate report
        </button>
        <button className="inline-flex items-center px-3 py-1.5 rounded-xl text-[11px] font-medium bg-emerald-500 hover:bg-emerald-600 text-slate-950">
          Update orders
        </button>
        <div className="flex items-center gap-2 ml-1">
          <button className="h-8 w-8 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-xs">
            🔔
          </button>
          <div className="h-8 w-8 rounded-full bg-slate-500 overflow-hidden flex items-center justify-center text-xs font-semibold text-white">
            {user?.username?.[0] || "A"}
          </div>
        </div>
      </div>
    </header>
  );
}
