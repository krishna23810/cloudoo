import React, { useState } from "react";

export default function ApiKeysTab({
  apiKeys,
  copiedKeyId,
  onCopyKey,
  onCreateKey,
  onDeleteKey,
}) {
  const [newKeyName, setNewKeyName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreateKey(newKeyName);
    setNewKeyName("");
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-950">Public API Keys</h2>
          <p className="text-sm text-slate-600 mt-1">
            Include this key in the <code className="bg-slate-100 text-slate-800 px-2 py-0.5 rounded font-mono text-xs">x-api-key</code> header of your secondary applications.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex gap-2 w-full sm:w-auto">
          <input
            type="text"
            placeholder="Key name (e.g. Mobile App)..."
            value={newKeyName}
            onChange={(e) => setNewKeyName(e.target.value)}
            className="bg-white border border-slate-300 rounded-full px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full sm:w-60"
          />
          <button
            type="submit"
            className="bg-slate-950 hover:bg-slate-800 text-white rounded-full px-5 py-2 text-sm font-semibold cursor-pointer shrink-0 transition-all"
          >
            + Generate Key
          </button>
        </form>
      </div>

      <div className="space-y-4">
        {apiKeys.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center">
            <p className="text-slate-500 mb-4">No API keys in this project yet.</p>
            <button
              onClick={() => onCreateKey("Default Key")}
              className="bg-slate-950 text-white rounded-full px-5 py-2 text-sm font-semibold cursor-pointer"
            >
              Create your first key
            </button>
          </div>
        ) : (
          apiKeys.map((k) => (
            <div
              key={k.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-slate-300 transition-all shadow-xs"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="text-base font-bold text-slate-950">{k.name}</span>
                  <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full uppercase">
                    Active
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-sm font-medium text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-lg">
                    {k.key}
                  </span>
                  <span className="text-xs text-slate-400">
                    Created {new Date(k.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
                <button
                  onClick={() => onCopyKey(k.key, k.id)}
                  className="bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer transition-all"
                >
                  {copiedKeyId === k.id ? "✓ Copied!" : "Copy Key"}
                </button>
                <button
                  onClick={() => onDeleteKey(k.id)}
                  className="bg-white hover:bg-rose-50 text-rose-600 border border-rose-200 rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer transition-all"
                >
                  Revoke
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
