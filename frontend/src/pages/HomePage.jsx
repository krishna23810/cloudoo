import React, { useState } from "react";
import { Link } from "react-router";
import { useCloud } from "../context/CloudContext.jsx";

export default function HomePage() {
  const {
    user,
    health,
    stats,
    projects,
    selectedProjectId,
    setSelectedProjectId,
    createProject,
    apiKeys,
    files,
    isUploading,
    uploadMessage,
    uploadFile,
    setAuthModal,
  } = useCloud();

  const [newProjectName, setNewProjectName] = useState("");

  const handleCreateProject = (e) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;
    createProject(newProjectName.trim());
    setNewProjectName("");
  };

  return (
    <div className="flex-1">
      {/* 1. HERO SECTION */}
      <section className="max-w-[1060px] mx-auto px-6 pt-14 pb-12">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-10 text-[11px] font-medium tracking-[0.18em] uppercase text-zinc-500">
          <span className="w-6 h-px bg-zinc-300"></span>
          <span>INDEPENDENT SOFTWARE, BY ODDSTEAL</span>
        </div>

        {/* Main Hero: Headline + Narrative & Engine Card */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center mb-16">
          {/* Left Column: Heading & Value Prop */}
          <div className="md:col-span-7">
            <h1 className="text-4xl sm:text-[48px] font-bold tracking-tight text-zinc-950 leading-[1.12] mb-6">
              Thoughtful cloud.
              <span className="text-[#4338ca] block mt-1">Made without complexity.</span>
            </h1>

            <p className="text-[15px] text-zinc-600 leading-relaxed max-w-lg mb-8">
              Stop configuring S3 buckets, complex CORS headers, and IAM permissions for every application. Generate a single public key, call one endpoint, and get instant permanent CDN URLs.
            </p>

            <div className="flex items-center gap-3">
              {user ? (
                <>
                  <Link
                    to="/keys"
                    className="bg-zinc-950 hover:bg-zinc-800 text-white rounded-full px-5 py-2.5 text-xs font-medium transition-all shadow-xs inline-flex items-center gap-2"
                  >
                    Manage API Keys →
                  </Link>
                  <Link
                    to="/files"
                    className="rounded-full border border-zinc-300 bg-transparent px-4 py-2.5 text-xs font-medium text-zinc-800 hover:bg-zinc-50 transition-colors"
                  >
                    Browse Files
                  </Link>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setAuthModal("register")}
                    className="bg-zinc-950 hover:bg-zinc-800 text-white rounded-full px-5 py-2.5 text-xs font-medium transition-all shadow-xs cursor-pointer inline-flex items-center gap-2"
                  >
                    Create developer account →
                  </button>
                  <button
                    onClick={() => setAuthModal("login")}
                    className="rounded-full border border-zinc-300 bg-transparent px-4 py-2.5 text-xs font-medium text-zinc-800 hover:bg-zinc-50 transition-colors cursor-pointer"
                  >
                    Sign in
                  </button>
                </>
              )}
            </div>

            {/* Feature Badges / Dots */}
            <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-500 mt-10">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#00df89]"></span>
                Cloudflare R2 Zero-Egress Storage
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#4338ca]"></span>
                Multi-App Ready (API Key per project)
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                Instant Public CDN URLs
              </span>
            </div>
          </div>

          {/* Right Column: Storage Gateway Engine Card */}
          <div className="md:col-span-5 md:pt-1">
            <div className="bg-[#f7f6ff] border border-indigo-100 rounded-2xl p-6 shadow-xs">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-bold tracking-widest text-[#4338ca] uppercase">
                  Storage Gateway Engine
                </span>
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00df89] animate-pulse"></span>
                  Operational
                </span>
              </div>

              <h3 className="text-lg font-bold text-zinc-950 mb-2">
                {health.storageProvider || "Cloudflare R2"}
              </h3>
              <p className="text-xs text-zinc-600 mb-6 leading-relaxed">
                Files uploaded through your public keys are stored with high durability across Cloudflare's global edge network without bandwidth download charges.
              </p>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white p-3.5 rounded-xl border border-zinc-200">
                  <div className="text-[11px] font-medium text-zinc-500 mb-1">Storage Used</div>
                  <div className="text-xl font-bold text-zinc-950">
                    {user ? `${stats.totalMB} MB` : "0 MB"}
                  </div>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-zinc-200">
                  <div className="text-[11px] font-medium text-zinc-500 mb-1">Total Assets</div>
                  <div className="text-xl font-bold text-zinc-950">
                    {user ? stats.totalFiles : 0}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. THREE PILLAR CARDS (FEATURES) */}
        <div id="features" className="pt-8">
          <div className="flex items-center justify-between pb-6 text-[11px] font-medium tracking-[0.16em] uppercase text-zinc-500 border-t border-zinc-100 pt-6">
            <span>BUILT FOR DEVELOPERS</span>
            <span className="flex items-center gap-2 text-zinc-500">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00df89]"></span>
              Active Engine: {health.storageProvider || "Cloudflare R2"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Pillar 1 */}
            <div className="bg-[#f5f4ff] border border-indigo-100/70 rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-indigo-900/90 text-white flex items-center justify-center mb-4 text-base font-semibold">
                  01
                </div>
                <h3 className="text-base font-semibold text-zinc-950 mb-1.5">No Cloud Setup</h3>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Skip AWS and Cloudflare IAM consoles entirely. Create an app workspace and get an upload key in 5 seconds.
                </p>
              </div>
              <div className="pt-6 text-[11px] font-medium text-indigo-700">
                Zero IAM or CORS overhead →
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="bg-[#fffbeb] border border-amber-200/60 rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center mb-4 text-base font-semibold">
                  02
                </div>
                <h3 className="text-base font-semibold text-zinc-950 mb-1.5">Cloudflare R2 Powered</h3>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Global edge storage with zero egress bandwidth charges. Your files stream at lightning speed without download bills.
                </p>
              </div>
              <div className="pt-6 text-[11px] font-medium text-amber-800">
                $0 egress fees forever →
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="bg-[#f0fdf4] border border-emerald-200/70 rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-800 text-white flex items-center justify-center mb-4 text-base font-semibold">
                  03
                </div>
                <h3 className="text-base font-semibold text-zinc-950 mb-1.5">Plug & Play Anywhere</h3>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Works effortlessly with single-line requests from React, Node.js, Python, iOS, Android, or terminal scripts.
                </p>
              </div>
              <div className="pt-6 text-[11px] font-medium text-emerald-800">
                Standard REST API →
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LOGGED-IN: CONSOLE WORKSPACE & STATS */}
      {user ? (
        <section className="max-w-[1060px] mx-auto px-6 pb-20 pt-4">
          <div className="border-t border-zinc-100 pt-8 mb-6">
            <h2 className="text-xl font-bold tracking-tight text-zinc-950 mb-1">
              Your Storage Console
            </h2>
            <p className="text-xs text-zinc-500">
              Manage workspaces, monitor storage consumption, and upload assets directly.
            </p>
          </div>

          {/* Workspace Switcher Bar */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Active Workspace:
              </span>
              <select
                value={selectedProjectId}
                onChange={(e) => setSelectedProjectId(e.target.value)}
                className="bg-white border border-slate-300 rounded-xl px-3.5 py-1.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer shadow-xs"
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <form onSubmit={handleCreateProject} className="flex items-center gap-2 w-full sm:w-auto">
              <input
                type="text"
                placeholder="New workspace / app..."
                value={newProjectName}
                onChange={(e) => setNewProjectName(e.target.value)}
                className="bg-white border border-slate-300 rounded-full px-4 py-1.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full sm:w-56"
              />
              <button
                type="submit"
                className="bg-slate-950 hover:bg-slate-800 text-white rounded-full px-4 py-1.5 text-xs font-semibold shrink-0 cursor-pointer transition-all"
              >
                + Add App
              </button>
            </form>
          </div>

          {/* Overview Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white border border-slate-200 hover:border-slate-300 transition-all rounded-3xl p-7 shadow-xs">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Active API Keys
              </div>
              <div className="text-4xl font-extrabold text-slate-950 mb-2">
                {apiKeys.length}
              </div>
              <p className="text-sm text-slate-600 mb-5">
                Ready to authenticate uploads from your apps.
              </p>
              <Link
                to="/keys"
                className="text-xs font-semibold text-slate-900 border border-slate-200 hover:bg-slate-50 rounded-full px-4 py-2 transition-all inline-block"
              >
                View API Keys →
              </Link>
            </div>

            <div className="bg-white border border-slate-200 hover:border-slate-300 transition-all rounded-3xl p-7 shadow-xs">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Stored Assets
              </div>
              <div className="text-4xl font-extrabold text-slate-950 mb-2">
                {files.length}
              </div>
              <p className="text-sm text-slate-600 mb-5">
                Files stored in this workspace.
              </p>
              <Link
                to="/files"
                className="text-xs font-semibold text-slate-900 border border-slate-200 hover:bg-slate-50 rounded-full px-4 py-2 transition-all inline-block"
              >
                Open File Manager →
              </Link>
            </div>

            <div className="bg-white border border-slate-200 hover:border-slate-300 transition-all rounded-3xl p-7 shadow-xs">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                1-Line Integration
              </div>
              <div className="text-4xl font-extrabold text-[#4f46e5] mb-2">
                Ready
              </div>
              <p className="text-sm text-slate-600 mb-5">
                Works in cURL, React, Node.js, and Python.
              </p>
              <Link
                to="/integration"
                className="text-xs font-semibold text-slate-900 border border-slate-200 hover:bg-slate-50 rounded-full px-4 py-2 transition-all inline-block"
              >
                Get Code Snippet →
              </Link>
            </div>
          </div>

          {/* Quick File Upload Box */}
          <div className="bg-emerald-50/60 border border-emerald-200 rounded-3xl p-7 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h3 className="text-lg font-bold text-emerald-950 mb-1">
                Quick File Upload Test
              </h3>
              <p className="text-sm text-emerald-800">
                Upload any image, audio, or document to verify Cloudflare R2 persistence and get an instant CDN link.
              </p>
            </div>
            <div>
              <label className="bg-slate-950 hover:bg-slate-800 text-white rounded-full px-5 py-2.5 text-sm font-semibold cursor-pointer transition-all inline-flex items-center gap-2 shrink-0">
                {isUploading ? "Uploading..." : "Select File to Upload ↑"}
                <input
                  type="file"
                  onChange={(e) => uploadFile(e.target.files?.[0])}
                  disabled={isUploading}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {uploadMessage && (
            <div className="mt-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-semibold flex items-center gap-2">
              ✓ {uploadMessage}
            </div>
          )}
        </section>
      ) : (
        /* 4. LOGGED-OUT: HOW IT WORKS SECTION */
        <section id="how-it-works" className="max-w-[1060px] mx-auto px-6 py-16 border-t border-zinc-100">
          <div className="text-center max-w-lg mx-auto mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-950 mb-3">
              How Cloudoo Works
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Three steps to never thinking about cloud storage infrastructure again.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl border border-zinc-200/70 bg-zinc-50/50">
              <div className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-2">Step 01</div>
              <h3 className="text-base font-semibold text-zinc-950 mb-2">Create a Workspace</h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Sign in with one click and create dedicated storage workspaces for each of your applications.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-zinc-200/70 bg-zinc-50/50">
              <div className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-2">Step 02</div>
              <h3 className="text-base font-semibold text-zinc-950 mb-2">Copy Public Key</h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Generate a unique <code className="bg-zinc-200/60 px-1.5 py-0.5 rounded font-mono text-[11px]">pk_live_...</code> key with 1 click. No secrets to rotate or expose.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-zinc-200/70 bg-zinc-50/50">
              <div className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-2">Step 03</div>
              <h3 className="text-base font-semibold text-zinc-950 mb-2">Stream & Deploy</h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Call <code className="bg-zinc-200/60 px-1.5 py-0.5 rounded font-mono text-[11px]">POST /v1/files/upload</code> from any project. Cloudflare R2 serves your files worldwide.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => setAuthModal("register")}
              className="bg-zinc-950 hover:bg-zinc-800 text-white rounded-full px-6 py-2.5 text-xs font-medium transition-all shadow-xs cursor-pointer"
            >
              Start storing for free →
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
