import React from "react";

export default function StorageHero({ user, health, stats, onOpenAuth, onSelectTab }) {
  return (
    <section className="max-w-[1060px] mx-auto px-6 pt-14 pb-8">
      {/* Eyebrow matching oddsteal.tech */}
      <div className="flex items-center gap-3 mb-10 text-[11px] font-medium tracking-[0.18em] uppercase text-zinc-500">
        <span className="w-6 h-px bg-zinc-300"></span>
        <span>INDEPENDENT SOFTWARE, BY ODDSTEAL</span>
      </div>

      {/* Main 2-Column Hero */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start mb-14">
        {/* Left Column: Heading */}
        <div className="md:col-span-7">
          <h1 className="text-4xl sm:text-[48px] font-bold tracking-tight text-zinc-950 leading-[1.12]">
            Thoughtful cloud.
            <span className="text-[#4338ca] block mt-1">Made for real life.</span>
          </h1>
        </div>

        {/* Right Column: Narrative & Action */}
        <div className="md:col-span-5 md:pt-1">
          <p className="text-[15px] text-zinc-600 leading-relaxed mb-6">
            We're an independent company creating our own apps and software. Useful by purpose. Simple by design.
          </p>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                <button
                  onClick={() => onSelectTab("keys")}
                  className="bg-zinc-950 hover:bg-zinc-800 text-white rounded-full px-5 py-2 text-xs font-medium transition-all cursor-pointer shadow-xs"
                >
                  Manage keys →
                </button>
                <button
                  onClick={() => onSelectTab("files")}
                  className="text-xs font-medium text-zinc-600 hover:text-zinc-950 cursor-pointer"
                >
                  Browse files
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => onOpenAuth("register")}
                  className="bg-zinc-950 hover:bg-zinc-800 text-white rounded-full px-5 py-2 text-xs font-medium transition-all cursor-pointer shadow-xs"
                >
                  Get started →
                </button>
                <a
                  href="https://oddsteal.tech/about"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-medium text-zinc-600 hover:text-zinc-950 transition-colors"
                >
                  About Oddsteal ↗
                </a>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Collection Divider */}
      <div className="flex items-center justify-between pt-6 pb-6 text-[11px] font-medium tracking-[0.16em] uppercase text-zinc-500 border-t border-zinc-100">
        <span>FROM THE ODDSTEAL COLLECTION</span>
        <span className="flex items-center gap-2 text-zinc-500">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00df89]"></span>
          Available products
        </span>
      </div>

      {/* Product Cards Row matching oddsteal.tech */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Card 1: Ghost Call */}
        <div className="bg-[#f5f4ff] border border-indigo-100/70 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-xl bg-indigo-900/90 text-white flex items-center justify-center mb-4 text-xl">
              👻
            </div>
            <h3 className="text-base font-semibold text-zinc-950 mb-1">Meet Ghost Call.</h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Private calls, without the noise.
            </p>
          </div>
          <div className="pt-6 flex justify-between items-center text-xs text-zinc-400">
            <span>Product 01 / Calling</span>
            <a href="https://oddsteal.tech/products" className="text-zinc-700 hover:text-zinc-950 font-medium">
              Discover →
            </a>
          </div>
        </div>

        {/* Card 2: Celebrate Tithi */}
        <div className="bg-[#fffbeb] border border-amber-200/60 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-xl bg-amber-600 text-white flex items-center justify-center mb-4 text-xl">
              🌙
            </div>
            <h3 className="text-base font-semibold text-zinc-950 mb-1">Celebrate Tithi.</h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Your birthday, written in the moon.
            </p>
          </div>
          <div className="pt-6 flex justify-between items-center text-xs text-zinc-400">
            <span>Product 02 / Astrology</span>
            <a href="https://oddsteal.tech/products" className="text-zinc-700 hover:text-zinc-950 font-medium">
              Discover →
            </a>
          </div>
        </div>

        {/* Card 3: Cloud Storage Gateway */}
        <div className="bg-[#f0fdf4] border border-emerald-200/70 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-xl bg-emerald-800 text-white flex items-center justify-center mb-4 text-xl">
              ⚡
            </div>
            <h3 className="text-base font-semibold text-zinc-950 mb-1">Cloud Storage.</h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              One API key. Cloudflare R2 backend.
            </p>
          </div>
          <div className="pt-6 flex justify-between items-center text-xs text-zinc-500">
            <span>Product 03 / Storage</span>
            <span className="font-semibold text-emerald-800 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00df89]"></span>
              {user ? `${stats.totalMB} MB` : "Ready"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
