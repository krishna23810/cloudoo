import React from "react";
import Logo from "../ui/Logo";

export default function Header({ user, activeTab, setActiveTab, onOpenAuth, onLogout, fileCount }) {
  return (
    <header className="bg-[#f1f0fd] border-b border-indigo-100/70 px-6 py-3.5 sticky top-0 z-40 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo & Product Badge */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab("overview")}>
          <Logo />
          <span className="text-[11px] font-bold tracking-wider uppercase bg-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-full ml-1">
            Cloud Storage
          </span>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-7">
          <button
            onClick={() => setActiveTab("overview")}
            className={`text-sm font-medium transition-colors cursor-pointer ${
              activeTab === "overview" ? "text-slate-950 font-bold" : "text-slate-600 hover:text-slate-950"
            }`}
          >
            Overview
          </button>
          {user && (
            <>
              <button
                onClick={() => setActiveTab("keys")}
                className={`text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === "keys" ? "text-slate-950 font-bold" : "text-slate-600 hover:text-slate-950"
                }`}
              >
                API Keys
              </button>
              <button
                onClick={() => setActiveTab("files")}
                className={`text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === "files" ? "text-slate-950 font-bold" : "text-slate-600 hover:text-slate-950"
                }`}
              >
                Files ({fileCount || 0})
              </button>
              <button
                onClick={() => setActiveTab("snippets")}
                className={`text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === "snippets" ? "text-slate-950 font-bold" : "text-slate-600 hover:text-slate-950"
                }`}
              >
                Integration Code
              </button>
            </>
          )}
        </nav>

        {/* User Auth Actions */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-slate-700 hidden sm:inline-block">
                {user.name || user.email}
              </span>
              <button
                onClick={onLogout}
                className="bg-transparent hover:bg-white/80 text-slate-800 border border-slate-300 rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer"
              >
                Sign out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => onOpenAuth("login")}
                className="bg-transparent hover:bg-white text-slate-800 border border-slate-300 rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer"
              >
                Sign in
              </button>
              <button
                onClick={() => onOpenAuth("register")}
                className="bg-slate-950 hover:bg-slate-800 text-white rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-xs"
              >
                Get started →
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
