import React from "react";

export default function OverviewTab({
  apiKeysCount,
  filesCount,
  isUploading,
  uploadMessage,
  onFileUpload,
  onSelectTab,
}) {
  return (
    <div className="space-y-8">
      {/* 3 Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-200 hover:border-slate-300 transition-all rounded-3xl p-7 shadow-xs">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            Active API Keys
          </div>
          <div className="text-4xl font-extrabold text-slate-950 mb-2">
            {apiKeysCount}
          </div>
          <p className="text-sm text-slate-600 mb-5">
            Ready to authenticate uploads from your apps.
          </p>
          <button
            onClick={() => onSelectTab("keys")}
            className="text-xs font-semibold text-slate-900 border border-slate-200 hover:bg-slate-50 rounded-full px-4 py-2 transition-all cursor-pointer"
          >
            View API Keys →
          </button>
        </div>

        <div className="bg-white border border-slate-200 hover:border-slate-300 transition-all rounded-3xl p-7 shadow-xs">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            Stored Assets
          </div>
          <div className="text-4xl font-extrabold text-slate-950 mb-2">
            {filesCount}
          </div>
          <p className="text-sm text-slate-600 mb-5">
            Files stored in this workspace.
          </p>
          <button
            onClick={() => onSelectTab("files")}
            className="text-xs font-semibold text-slate-900 border border-slate-200 hover:bg-slate-50 rounded-full px-4 py-2 transition-all cursor-pointer"
          >
            Open File Manager →
          </button>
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
          <button
            onClick={() => onSelectTab("snippets")}
            className="text-xs font-semibold text-slate-900 border border-slate-200 hover:bg-slate-50 rounded-full px-4 py-2 transition-all cursor-pointer"
          >
            Get Code Snippet →
          </button>
        </div>
      </div>

      {/* Quick Upload Tester */}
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
              onChange={onFileUpload}
              disabled={isUploading}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {uploadMessage && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-semibold flex items-center gap-2">
          ✓ {uploadMessage}
        </div>
      )}
    </div>
  );
}
