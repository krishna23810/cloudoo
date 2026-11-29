import React from "react";

export default function StorageHero({ user, health, stats, onOpenAuth, onSelectTab }) {
  return (
    <section className="max-w-7xl mx-auto px-6 pt-16 pb-12">
      <div className="text-xs font-bold tracking-[0.16em] uppercase text-slate-500 mb-6 flex items-center gap-2">
        <span>— INDEPENDENT SOFTWARE, BY ODDSTEAL —</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Headline */}
        <div className="lg:col-span-7">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 leading-[1.08] mb-6">
            Thoughtful cloud.
            <span className="text-[#4f46e5] block mt-1">Made without complexity.</span>
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
            Stop configuring S3 buckets, complex CORS headers, and IAM permissions for every application. Generate a single public key, call one endpoint, and get instant permanent CDN URLs.
          </p>

          <div className="flex flex-wrap gap-3 items-center">
            {user ? (
              <>
                <button
                  onClick={() => onSelectTab("keys")}
                  className="bg-slate-950 hover:bg-slate-800 text-white rounded-full px-6 py-2.5 text-sm font-semibold transition-all cursor-pointer shadow-xs flex items-center gap-2"
                >
                  Manage API Keys →
                </button>
                <button
                  onClick={() => onSelectTab("files")}
                  className="bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 rounded-full px-6 py-2.5 text-sm font-semibold transition-all cursor-pointer"
                >
                  Browse Files
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => onOpenAuth("register")}
                  className="bg-slate-950 hover:bg-slate-800 text-white rounded-full px-6 py-2.5 text-sm font-semibold transition-all cursor-pointer shadow-xs"
                >
                  Create developer account →
                </button>
                <button
                  onClick={() => onOpenAuth("login")}
                  className="bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 rounded-full px-6 py-2.5 text-sm font-semibold transition-all cursor-pointer"
                >
                  Sign in
                </button>
              </>
            )}
          </div>

          {/* Feature Badges */}
          <div className="flex flex-wrap items-center gap-6 text-xs font-semibold text-slate-500 mt-10">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00df89]"></span>
              Cloudflare R2 Zero-Egress Storage
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#4f46e5]"></span>
              Multi-App Ready (API Key per project)
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
              Instant Public CDN URLs
            </span>
          </div>
        </div>

        {/* Right Column: Engine Status Card */}
        <div className="lg:col-span-5">
          <div className="bg-[#f7f6ff] border border-indigo-100 rounded-3xl p-7 shadow-xs">
            <div className="flex justify-between items-center mb-5">
              <span className="text-[11px] font-bold tracking-widest text-[#4f46e5] uppercase">
                Storage Gateway Engine
              </span>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00df89] animate-pulse"></span>
                Operational
              </span>
            </div>

            <h3 className="text-xl font-bold text-slate-950 mb-2">
              {health.storageProvider || "Cloudflare R2 Global"}
            </h3>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">
              Files uploaded through your public keys are stored with high durability across Cloudflare's global edge network without bandwidth download charges.
            </p>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white p-4 rounded-2xl border border-slate-200">
                <div className="text-xs font-medium text-slate-500 mb-1">Storage Used</div>
                <div className="text-2xl font-extrabold text-slate-950">
                  {user ? `${stats.totalMB} MB` : "0 MB"}
                </div>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-slate-200">
                <div className="text-xs font-medium text-slate-500 mb-1">Total Assets</div>
                <div className="text-2xl font-extrabold text-slate-950">
                  {user ? stats.totalFiles : 0}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
