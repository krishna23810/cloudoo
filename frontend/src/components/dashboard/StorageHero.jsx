import React from "react";
import { Link } from "react-router";

export default function StorageHero({ user, health, stats, onOpenAuth }) {
  return (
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
                  onClick={() => onOpenAuth("register")}
                  className="bg-zinc-950 hover:bg-zinc-800 text-white rounded-full px-5 py-2.5 text-xs font-medium transition-all shadow-xs cursor-pointer inline-flex items-center gap-2"
                >
                  Create developer account →
                </button>
                <button
                  onClick={() => onOpenAuth("login")}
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

      {/* Feature Pillar Cards */}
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
  );
}
