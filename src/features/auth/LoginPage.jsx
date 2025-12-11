// src/features/auth/LoginPage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
  const { login, loading, isAuthenticated } = useAuth();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const result = await login(username, password);
    if (result.ok) {
      navigate("/");
    } else {
      setError(result.error || "Login failed");
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#020409] text-gray-100 overflow-hidden">
      {/* Background glow circles */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-32 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />
      </div>

      {/* Simple circuit-style side blocks (purely decorative) */}
      <div className="pointer-events-none hidden md:block absolute left-8 top-1/2 -translate-y-1/2">
        <div className="h-1 w-24 bg-slate-800" />
        <div className="mt-2 h-10 w-16 rounded-xl border border-slate-800 bg-slate-900/60 shadow-lg shadow-black/60" />
        <div className="mt-2 h-1 w-10 bg-slate-800" />
      </div>
      <div className="pointer-events-none hidden md:block absolute right-8 top-1/2 -translate-y-1/2">
        <div className="h-1 w-24 bg-slate-800 ml-auto" />
        <div className="mt-2 h-10 w-16 rounded-xl border border-slate-800 bg-slate-900/60 shadow-lg shadow-black/60 ml-auto" />
        <div className="mt-2 h-1 w-10 bg-slate-800 ml-auto" />
      </div>

      {/* Main card */}
      <div className="relative z-10 w-full max-w-md px-4">
        <div className="rounded-3xl bg-gradient-to-b from-slate-900/95 via-slate-950/95 to-black/95 border border-slate-800/80 shadow-[0_0_80px_rgba(37,99,235,0.35)] px-8 py-8 md:px-10 md:py-10">
          {/* Top subtle dots / header bar */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex gap-1">
              <span className="h-1 w-6 rounded-full bg-slate-700" />
              <span className="h-1 w-4 rounded-full bg-slate-800" />
            </div>
            {/* Logo circle */}
            <div className="flex items-center justify-center h-14 w-14 rounded-2xl bg-slate-900 border border-slate-700 shadow-inner shadow-black/80">
              <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-blue-500 via-cyan-400 to-indigo-500 flex items-center justify-center">
                <div className="h-6 w-6 rounded-full bg-slate-950/90 border border-white/30" />
              </div>
            </div>
            <div className="flex gap-1 opacity-0 md:opacity-100">
              <span className="h-1 w-4 rounded-full bg-slate-800" />
              <span className="h-1 w-6 rounded-full bg-slate-700" />
            </div>
          </div>

          {/* Heading + subtext */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-semibold tracking-tight mb-1">
              Welcome Back
            </h1>
            
          </div>

          {/* Error state */}
          {error && (
            <div className="mb-4 text-xs text-red-400 bg-red-950/40 border border-red-800/60 px-3 py-2 rounded-xl">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username */}
            <div className="space-y-1.5">
              <label className="block text-xs text-slate-400">
                Email address
              </label>
              <div className="relative">
                {/* Left icon block */}
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500 text-xs">
                  @
                </span>
                <input
                  type="text"
                  className="w-full bg-slate-900/80 border border-slate-700/80 rounded-xl pl-8 pr-3 py-2.5 text-xs md:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/70 focus:border-blue-500/70 transition-all"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                  placeholder="Email or username"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="block text-xs text-slate-400">Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500 text-xs">
                  🔒
                </span>
                <input
                  type="password"
                  className="w-full bg-slate-900/80 border border-slate-700/80 rounded-xl pl-8 pr-10 py-2.5 text-xs md:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/70 focus:border-blue-500/70 transition-all"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                />
                {/* Optional: forgot password link */}
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 text-[10px] md:text-xs text-slate-400 hover:text-blue-400"
                >
                  Forgot?
                </button>
              </div>
            </div>

            {/* Primary CTA */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full rounded-xl py-2.5 text-sm font-medium tracking-wide bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-500 shadow-[0_0_25px_rgba(37,99,235,0.8)] hover:shadow-[0_0_35px_rgba(37,99,235,1)] hover:from-blue-400 hover:via-blue-500 hover:to-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="h-px flex-1 bg-slate-800" />
            <span className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
              <p className="text-xs text-slate-400">
              Forget password?{" "}
              <button
                type="button"
                className="text-xs font-medium text-blue-400 hover:text-blue-300 hover:underline"
              >
                Click Here
              </button>
            </p>
            </span>
            <div className="h-px flex-1 bg-slate-800" />
          </div>

          {/* Social buttons */}
          {/* <div className="grid grid-cols-3 gap-3">
            
            <button
              type="button"
              className="flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900/70 py-2 text-xs font-medium text-slate-100 hover:bg-slate-800/80 transition-all"
            >
              <span className="text-lg"></span>
            </button>

           
            <button
              type="button"
              className="flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900/70 py-2 text-xs font-medium text-slate-100 hover:bg-slate-800/80 transition-all"
            >
              <span className="text-sm">G</span>
            </button>

         
            <button
              type="button"
              className="flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900/70 py-2 text-xs font-medium text-slate-100 hover:bg-slate-800/80 transition-all"
            >
              <span className="text-sm">X</span>
            </button>
          </div> */}
        </div>
      </div>
    </div>
  );
}
