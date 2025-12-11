// // import { Link, useLocation } from "react-router-dom";
// // import { useAuth } from "../../context/AuthContext";

// // export default function Layout({ children }) {
// //   const { logout, user } = useAuth();
// //   const location = useLocation();

// //   const isActive = (path) =>
// //     location.pathname === path
// //       ? "bg-gray-800 text-white"
// //       : "text-gray-200 hover:bg-gray-800 hover:text-white";

// //   return (
// //     <div className="min-h-screen flex bg-gray-100">
// //       <aside className="w-64 bg-gray-900 text-gray-100 flex flex-col">
// //         <div className="px-4 py-4 text-lg font-bold border-b border-gray-700">
// //           Data Provider Admin
// //         </div>
// //         <nav className="flex-1 px-2 py-4 space-y-1 text-sm">
// //           <Link to="/" className={`block rounded px-3 py-2 ${isActive("/")}`}>
// //             Dashboard
// //           </Link>
// //           <Link
// //             to="/api-keys"
// //             className={`block rounded px-3 py-2 ${isActive("/api-keys")}`}
// //           >
// //             API Keys
// //           </Link>
// //           <Link
// //             to="/upload"
// //             className={`block rounded px-3 py-2 ${isActive("/upload")}`}
// //           >
// //             CSV Uploads
// //           </Link>
// //           <Link
// //             to="/pincodes"
// //             className={`block rounded px-3 py-2 ${isActive("/pincodes")}`}
// //           >
// //             Pincode Data
// //           </Link>
// //            <Link
// //     to="/ifsc"
// //     className={`block rounded px-3 py-2 ${isActive("/ifsc")}`}
// //   >
// //     IFSC Data
// //   </Link>
// //         </nav>
// //         <div className="px-4 py-3 border-t border-gray-700 text-xs text-gray-300 flex items-center justify-between">
// //           <span>{user?.username}</span>
// //           <button
// //             onClick={logout}
// //             className="px-3 py-1 rounded bg-red-600 hover:bg-red-700 text-xs"
// //           >
// //             Logout
// //           </button>
// //         </div>
// //       </aside>

// //       <main className="flex-1 flex flex-col">
// //         <header className="h-14 bg-white shadow flex items-center justify-between px-6">
// //           <div className="font-semibold text-gray-700 text-sm">
// //             Admin Control Panel
// //           </div>
// //         </header>
// //         <section className="flex-1 p-6">{children}</section>
// //       </main>
// //     </div>
// //   );
// // }


// // src/features/layout/Layout.jsx
// // import React, { useState } from "react";
// // import { useLocation } from "react-router-dom";
// // import { useAuth } from "../../context/AuthContext";
// // import Sidebar from "./Sidebar";
// // import AppHeader from "./AppHeader";
// // import AppFooter from "./AppFooter";

// // /**
// //  * Fixed dashboard layout:
// //  * - Centered "frame" like the screenshot
// //  * - Dark theme
// //  * - Sidebar collapsible via header toggle button
// //  * - Header + footer reused on all pages
// //  * - Children = page content rendered inside main area
// //  */
// // export default function Layout({ children }) {
// //   const { user, logout } = useAuth();
// //   const location = useLocation();

// //   // Controls collapsed / expanded state of sidebar
// //   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

// //   const handleToggleSidebar = () => {
// //     setIsSidebarCollapsed((prev) => !prev);
// //   };

// //   return (
// //     <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4 py-6">
// //       {/* Main dashboard frame (like a big card) */}
// //       <div className="flex w-full max-w-6xl min-h-[80vh] rounded-3xl bg-slate-950 border border-slate-800 shadow-[0_0_60px_rgba(15,23,42,0.9)] overflow-hidden">
// //         {/* Sidebar */}
// //         <Sidebar
// //           isCollapsed={isSidebarCollapsed}
// //           currentPath={location.pathname}
// //           user={user}
// //           onLogout={logout}
// //         />

// //         {/* Main content area */}
// //         <div className="flex flex-1 flex-col bg-slate-900/60">
// //           <AppHeader
// //             user={user}
// //             onToggleSidebar={handleToggleSidebar}
// //             isSidebarCollapsed={isSidebarCollapsed}
// //           />
// //           <main className="flex-1 overflow-y-auto p-6">
// //             {children}
// //           </main>
// //           <AppFooter />
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }


// import React, { useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";

// export default function Layout({ children }) {
//   const { user, logout } = useAuth();
//   const location = useLocation();

//   const [collapsed, setCollapsed] = useState(false);

//   const handleToggleSidebar = () => setCollapsed((prev) => !prev);

//   return (
//     <div className="min-h-screen bg-slate-950 text-slate-100 flex">
//       {/* Sidebar */}
//       <Sidebar
//         collapsed={collapsed}
//         currentPath={location.pathname}
//         user={user}
//         onLogout={logout}
//       />

//       {/* Right side: header + content + footer */}
//       <div className="flex flex-1 flex-col">
//         <Topbar
//           collapsed={collapsed}
//           onToggleSidebar={handleToggleSidebar}
//           user={user}
//         />

//         <main className="flex-1 bg-slate-900/80 border-t border-slate-800 pt-4 px-4 md:px-6 pb-4 overflow-y-auto">
//           {/* Page title row (optional – you can also move inside pages) */}
//           {/* <div className="mb-4 text-xl font-semibold">Dashboard</div> */}
//           {children}
//         </main>

//         <Footer />
//       </div>
//     </div>
//   );
// }

// /* ---------------- Sidebar ---------------- */

// function Sidebar({ collapsed, currentPath, user, onLogout }) {
//   const navItems = [
//     { label: "Dashboard", path: "/" },
//     { label: "API Keys", path: "/api-keys" },
//     { label: "CSV Uploads", path: "/upload" },
//     { label: "Pincode Data", path: "/pincodes" },
//     { label: "IFSC Data", path: "/ifsc" },
//   ];

//   const isActive = (path) =>
//     currentPath === path
//       ? "bg-sky-600 text-white shadow-inner"
//       : "text-slate-300 hover:bg-slate-800/80 hover:text-white";

//   return (
//     <aside
//       className={`h-screen sticky top-0 bg-slate-950 border-r border-slate-800 flex flex-col transition-all duration-300 ${
//         collapsed ? "w-20" : "w-64"
//       }`}
//     >
//       {/* Logo / brand */}
//       <div className="flex items-center gap-3 px-4 py-4 border-b border-slate-800">
//         <div className="flex items-center justify-center h-9 w-9 rounded-2xl bg-sky-500/20 border border-sky-400/70">
//           <span className="text-sm font-semibold text-sky-300">DP</span>
//         </div>
//         {!collapsed && (
//           <div className="flex flex-col leading-tight">
//             <span className="text-sm font-semibold">WowDash</span>
//             <span className="text-[11px] text-slate-400">
//               Data Provider Admin
//             </span>
//           </div>
//         )}
//       </div>

//       {/* Main navigation */}
//       <div className="flex-1 px-2 py-3 space-y-4 text-sm overflow-y-auto">
//         <div>
//           {!collapsed && (
//             <p className="px-3 mb-1 text-[11px] uppercase tracking-[0.12em] text-slate-500">
//               Main
//             </p>
//           )}
//           {navItems.map((item) => (
//             <Link
//               key={item.path}
//               to={item.path}
//               className={`flex items-center gap-3 rounded-xl px-3 py-2.5 mb-1 transition-colors ${isActive(
//                 item.path
//               )}`}
//             >
//               {/* Fake icon – replace with lucide/react-icons if you want */}
//               <span className="h-2 w-2 rounded-full bg-slate-500" />
//               {!collapsed && <span>{item.label}</span>}
//             </Link>
//           ))}
//         </div>

//         {/* Example secondary section like “Application / Components” etc.
//             Add more items here if needed */}
//       </div>

//       {/* Bottom user + logout */}
//       <div className="px-3 py-3 border-t border-slate-800 flex items-center justify-between gap-2 text-[11px]">
//         <div className="flex items-center gap-2 overflow-hidden">
//           <div className="h-7 w-7 rounded-full bg-slate-700 flex items-center justify-center text-[10px] uppercase">
//             {user?.username?.[0] || "A"}
//           </div>
//           {!collapsed && (
//             <div className="flex flex-col leading-tight">
//               <span className="truncate max-w-[110px]">
//                 {user?.username || "Admin"}
//               </span>
//               <span className="text-[10px] text-slate-500">Online</span>
//             </div>
//           )}
//         </div>
//         {!collapsed && (
//           <button
//             onClick={onLogout}
//             className="px-3 py-1 rounded-lg bg-red-500 hover:bg-red-600 text-[11px] font-medium text-white transition-colors"
//           >
//             Logout
//           </button>
//         )}
//       </div>
//     </aside>
//   );
// }

// /* ---------------- Topbar / Header ---------------- */

// function Topbar({ collapsed, onToggleSidebar, user }) {
//   return (
//     <header className="h-16 flex items-center justify-between px-4 md:px-6 bg-slate-950 border-b border-slate-800">
//       {/* Left: burger + breadcrumb */}
//       <div className="flex items-center gap-3">
//         <button
//           type="button"
//           onClick={onToggleSidebar}
//           className="flex flex-col justify-center gap-[3px] h-9 w-9 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 active:scale-95 transition"
//         >
//           <span className="mx-auto h-0.5 w-4 rounded-full bg-slate-200" />
//           <span className="mx-auto h-0.5 w-4 rounded-full bg-slate-200" />
//           <span className="mx-auto h-0.5 w-4 rounded-full bg-slate-200" />
//         </button>

//         <div className="hidden sm:flex flex-col">
//           <span className="text-xs text-slate-400">
//             Dashboard {collapsed ? "" : "· Admin"}
//           </span>
//           <span className="text-sm md:text-base font-semibold">
//             Welcome back, {user?.username || "Admin"}!
//           </span>
//         </div>
//       </div>

//       {/* Center: search */}
//       <div className="hidden md:flex flex-1 max-w-xl mx-4">
//         <div className="relative w-full">
//           <input
//             type="text"
//             placeholder="Search"
//             className="w-full bg-slate-900 border border-slate-700 rounded-2xl pl-9 pr-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/70 focus:border-sky-500/70"
//           />
//           <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[12px] text-slate-500">
//             🔍
//           </span>
//         </div>
//       </div>

//       {/* Right: actions */}
//       <div className="flex items-center gap-3">
//         <button className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-xl text-[11px] font-medium bg-slate-900 border border-slate-700 hover:bg-slate-800 text-slate-100">
//           Generate report
//         </button>
//         <button className="inline-flex items-center px-3 py-1.5 rounded-xl text-[11px] font-medium bg-emerald-500 hover:bg-emerald-600 text-slate-950">
//           Upgrade
//         </button>

//         <div className="flex items-center gap-2 ml-1">
//           <button className="h-8 w-8 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-xs">
//             🌙
//           </button>
//           <button className="h-8 w-8 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-xs">
//             🔔
//           </button>
//           <div className="h-8 w-8 rounded-full bg-slate-500 overflow-hidden flex items-center justify-center text-xs font-semibold">
//             {user?.username?.[0] || "A"}
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }

// /* ---------------- Footer ---------------- */

// function Footer() {
//   return (
//     <footer className="h-10 px-4 md:px-6 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
//       <span>© {new Date().getFullYear()} Data Provider. All rights reserved.</span>
//       <span className="hidden sm:inline">
//         a application for every api 
//       </span>
//     </footer>
//   );
// }


// src/components/layout/Layout.jsx
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

/**
 * Main Admin Layout
 *
 * - Desktop (lg+):
 *   - Fixed left sidebar (collapsible).
 *   - Header + footer static, only <main> area scrolls.
 *
 * - Mobile / Tablet (<lg):
 *   - No side sidebar.
 *   - Header me hamburger button.
 *   - Hamburger par click → header ke just niche
 *     full-width nav bar open/close hota hai.
 *
 * - Sirf content scroll hota hai (layout shell fixed lagta hai):
 *   - Root div = h-screen + overflow-hidden
 *   - <main> = flex-1 + overflow-y-auto
 */
export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const location = useLocation();

  // Sidebar collapse (desktop) + mobile nav open state
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  // Single toggle button controls:
  // - desktop: collapse/expand sidebar
  // - mobile/tablet: open/close nav below header
  const handleToggleMenu = () => {
    setIsSidebarCollapsed((prev) => !prev);
    setIsMobileNavOpen((prev) => !prev);
  };

  // Common nav config – same items for sidebar + mobile nav
  const navItems = [
    { label: "Dashboard", path: "/" },
    { label: "Users", path: "/users" },
    { label: "API Keys", path: "/api-keys" },
    { label: "CSV Uploads", path: "/upload" },
    { label: "Pincode Data", path: "/pincodes" },
    { label: "IFSC Data", path: "/ifsc" },
  ];

  // Desktop right panel offset based on sidebar width
  const desktopOffsetClass = isSidebarCollapsed ? "lg:ml-20" : "lg:ml-64";

  return (
    <div className="h-screen overflow-hidden bg-slate-950 text-slate-100 flex">
      {/* Desktop sidebar (fixed) */}
      <Sidebar
        navItems={navItems}
        currentPath={location.pathname}
        user={user}
        onLogout={logout}
        collapsed={isSidebarCollapsed}
      />

      {/* Right side: header + mobile nav + scrollable content + footer */}
      <div className={`flex-1 flex flex-col ${desktopOffsetClass}`}>
        <Topbar
          onToggleMenu={handleToggleMenu}
          currentPath={location.pathname}
        />

        {/* Mobile / tablet nav – header ke niche, not side */}
        <MobileNav
          navItems={navItems}
          currentPath={location.pathname}
          open={isMobileNavOpen}
          onClose={() => setIsMobileNavOpen(false)}
        />

        {/* Scrollable content area */}
        <main className="flex-1 overflow-y-auto bg-slate-900/80 border-t border-slate-800 px-4 md:px-6 py-4">
          {children}
        </main>

        <Footer />
      </div>
    </div>
  );
}

/* ---------------- Sidebar (desktop only) ---------------- */

function Sidebar({ navItems, currentPath, user, onLogout, collapsed }) {
  const isActive = (path) =>
    currentPath === path
      ? "bg-slate-800 text-white"
      : "text-slate-300 hover:bg-slate-800/80 hover:text-white";

  // Initials from user.name → "AC"
  const initials =
    user?.name && typeof user.name === "string"
      ? user.name
          .split(" ")
          .filter(Boolean)
          .slice(0, 2)
          .map((part) => part[0]?.toUpperCase())
          .join("")
      : "AD";

  return (
    <aside
      className={`hidden lg:flex lg:flex-col fixed inset-y-0 left-0 bg-slate-950 border-r border-slate-800 transition-[width] duration-300 ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Logo / title */}
      <div className="h-14 px-3 flex items-center border-b border-slate-800">
        <div className="flex items-center gap-2 overflow-hidden">
          <div className="h-7 w-7 rounded-lg bg-indigo-600 flex items-center justify-center text-[11px] font-semibold">
            KC
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-xs font-semibold tracking-tight">
                KaalChakra API
              </span>
              <span className="text-[10px] text-slate-500">Admin console</span>
            </div>
          )}
        </div>
      </div>

      {/* Main navigation */}
      <div className="flex-1 px-2 py-3 space-y-4 text-sm overflow-y-auto">
        <div>
          {!collapsed && (
            <p className="px-3 mb-1 text-[11px] uppercase tracking-[0.12em] text-slate-500">
              Main
            </p>
          )}
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 mb-1 transition-colors ${isActive(
                item.path
              )}`}
            >
              {/* Simple dot icon – later you can replace with lucide icons */}
              <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />
              {!collapsed && (
                <span className="text-xs whitespace-nowrap">
                  {item.label}
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom user + logout */}
      <div className="px-3 py-3 border-t border-slate-800 flex items-center justify-between gap-2 text-[11px]">
        <div className="flex items-center gap-2 overflow-hidden">
          <div className="h-7 w-7 rounded-full bg-slate-700 flex items-center justify-center text-[10px] uppercase">
            {initials}
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-[11px] font-medium truncate max-w-[120px]">
                {user?.name || "Admin"}
              </span>
              <span className="text-[10px] text-slate-500 truncate max-w-[140px]">
                {user?.email || "admin"}
              </span>
            </div>
          )}
        </div>
        {!collapsed && (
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

/* ---------------- Topbar ---------------- */

function Topbar({ onToggleMenu, currentPath }) {
  // Super light "breadcrumb" style title based on current path
  const segments = currentPath.split("/").filter(Boolean);
  const pageTitle =
    segments.length === 0
      ? "Dashboard"
      : segments[0] === "users"
      ? "Users"
      : segments[0] === "api-keys"
      ? "API Keys"
      : segments[0] === "upload"
      ? "CSV Uploads"
      : segments[0] === "pincodes"
      ? "Pincode Data"
      : segments[0] === "ifsc"
      ? "IFSC Data"
      : "Admin";

  return (
    <header className="h-14 px-4 md:px-6 bg-slate-950/95 border-b border-slate-800 flex items-center justify-between">
      {/* Left: toggle button + title */}
      <div className="flex items-center gap-3">
        {/* Hamburger:
            - On mobile/tablet → open/close MobileNav
            - On desktop → collapse/expand sidebar
         */}
        <button
          type="button"
          onClick={onToggleMenu}
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 transition-colors"
        >
          <span className="sr-only">Toggle navigation</span>
          <span className="flex flex-col gap-[3px]">
            <span className="h-[2px] w-4 bg-slate-200" />
            <span className="h-[2px] w-4 bg-slate-200" />
            <span className="h-[2px] w-4 bg-slate-200" />
          </span>
        </button>

        <div className="flex flex-col">
          <span className="text-xs font-semibold text-slate-100">
            {pageTitle}
          </span>
          <span className="text-[10px] text-slate-500">
            KaalChakra Data Provider · Admin
          </span>
        </div>
      </div>

      {/* Right side – placeholder actions (you can wire these later) */}
      <div className="hidden sm:flex items-center gap-2 text-[11px]">
        <button className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 hover:bg-slate-800">
          Generate report
        </button>
        <button className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-medium">
          Upgrade
        </button>
      </div>
    </header>
  );
}

/* ---------------- Mobile / Tablet Nav (header ke niche) ---------------- */

function MobileNav({ navItems, currentPath, open, onClose }) {
  if (!open) return null;

  const isActive = (path) =>
    currentPath === path
      ? "bg-slate-800 text-white"
      : "text-slate-300 hover:bg-slate-800/80 hover:text-white";

  return (
    <nav className="lg:hidden border-b border-slate-800 bg-slate-950/95 px-3 py-2">
      <div className="flex flex-col gap-1 text-xs">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            onClick={onClose}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 transition-colors ${isActive(
              item.path
            )}`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />
            <span>{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}

/* ---------------- Footer ---------------- */

function Footer() {
  return (
    <footer className="h-10 px-4 md:px-6 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
      <span>
        © {new Date().getFullYear()} KaalChakra Data Provider. All rights
        reserved.
      </span>
      <span className="hidden sm:inline">
        built for managing your data APIs
      </span>
    </footer>
  );
}
