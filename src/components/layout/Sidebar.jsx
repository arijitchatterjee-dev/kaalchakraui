// src/features/layout/Sidebar.jsx
import React from "react";
import { Link } from "react-router-dom";
import {Airplay} from "lucide-react";
/**
 * Sidebar with collapse / expand behavior.
 * - `isCollapsed` controls width & label visibility
 * - Highlights active route using `currentPath`
 */
export default function Sidebar({
  isCollapsed,
  currentPath,
  user,
  onLogout,
}) {
  const navItems = [
    { label: "Dashboard", icon: "Airplay", path: "/" },
    { label: "API Keys", path: "/api-keys" },
    { label: "CSV Uploads", path: "/upload" },
    { label: "Pincode Data", path: "/pincodes" },
    { label: "IFSC Data", path: "/ifsc" },
  ];

  const isActive = (path) =>
    currentPath === path
      ? "bg-slate-800 text-white"
      : "text-slate-300 hover:bg-slate-800/80 hover:text-white";

  return (
    <aside
      className={`h-full bg-slate-950 border-r border-slate-800 flex flex-col transition-all duration-300 ${
        isCollapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Top branding / logo */}
      <div className="flex items-center gap-2 px-4 py-4 border-b border-slate-800">
        <div className="flex items-center justify-center h-9 w-9 rounded-2xl bg-sky-500/20 border border-sky-400/60 shadow-inner shadow-sky-900">
          <span className="text-xs font-semibold text-sky-300">DP</span>
        </div>
        {!isCollapsed && (
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-slate-50">
              Data Provider
            </span>
            <span className="text-[11px] text-slate-400">
              Admin Console
            </span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1 text-sm">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-colors ${isActive(
              item.path
            )}`}
          >
            {/* Small left "icon" dot; replace with real icons later if you want */}
            <span className="h-2 w-2 rounded-full bg-slate-500" />
            {!isCollapsed && <span>{item.label}</span>}
          </Link>
        ))}
      </nav>

      {/* Footer area in sidebar */}
      <div className="px-3 py-3 border-t border-slate-800 text-[11px] text-slate-300 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 overflow-hidden">
          <div className="h-7 w-7 rounded-full bg-slate-800 flex items-center justify-center text-[10px] uppercase">
            {user?.username?.[0] || "A"}
          </div>
          {!isCollapsed && (
            <div className="flex flex-col leading-tight">
              <span className="truncate max-w-[110px]">
                {user?.username || "Admin"}
              </span>
              <span className="text-[10px] text-slate-500">
                Signed in
              </span>
            </div>
          )}
        </div>
        {!isCollapsed && (
          <button
            onClick={onLogout}
            className="px-3 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-[11px] font-medium text-white transition-colors"
          >
            Logout
          </button>
        )}
      </div>
    </aside>
  );
}
