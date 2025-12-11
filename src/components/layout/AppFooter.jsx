// src/features/layout/AppFooter.jsx
import React from "react";

/**
 * Small footer bar at bottom of layout.
 */
export default function AppFooter() {
  return (
    <footer className="h-10 px-6 border-t border-slate-800 bg-slate-950/90 flex items-center justify-between text-[11px] text-slate-500">
      <span>© {new Date().getFullYear()} Data Provider. All rights reserved.</span>
      <span className="hidden sm:inline">
        Built with ❤️ for your APIs.
      </span>
    </footer>
  );
}
