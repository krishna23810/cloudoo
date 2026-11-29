import React, { useState } from "react";
import { Link } from "react-router";
import {
  Boxes,
  Plus,
  Files,
  Key,
  Copy,
  Check,
  Trash2,
  Eye,
  EyeOff,
  Terminal,
  X,
  ChevronDown,
} from "lucide-react";
import { useCloud } from "../context/CloudContext.jsx";

export default function ApiKeysPage() {
  const {
    projects,
    selectedProjectId,
    setSelectedProjectId,
    createProject,
    apiKeys,
    createKey,
    deleteKey,
    files,
  } = useCloud();

  const [newKeyName, setNewKeyName] = useState("");
  const [copiedKeyId, setCopiedKeyId] = useState(null);
  const [visibleKeys, setVisibleKeys] = useState({});
  const [revokingId, setRevokingId] = useState(null);
  const [showNewWorkspace, setShowNewWorkspace] = useState(false);
  const [newWorkspaceName, setNewWorkspaceName] = useState("");

  const handleCopyKey = (key, id) => {
    navigator.clipboard?.writeText(key);
    setCopiedKeyId(id);
    setTimeout(() => setCopiedKeyId(null), 2000);
  };

  const handleCreateKey = (e) => {
    e.preventDefault();
    createKey(newKeyName.trim() || "Default Key");
    setNewKeyName("");
  };

  const handleCreateWorkspace = (e) => {
    e.preventDefault();
    if (!newWorkspaceName.trim()) return;
    createProject(newWorkspaceName.trim());
    setNewWorkspaceName("");
    setShowNewWorkspace(false);
  };

  const toggleVisibility = (id) => {
    setVisibleKeys((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleRevoke = async (id, name) => {
    if (
      window.confirm(
        `Are you sure you want to revoke "${name}"? Any applications using this key will immediately receive 401 Unauthorized.`
      )
    ) {
      setRevokingId(id);
      try {
        await deleteKey(id);
      } finally {
        setRevokingId(null);
      }
    }
  };

  return (
    <section className="max-w-[1060px] mx-auto px-6 py-10 flex-1 space-y-8">
      {/* 1. WORKSPACE HEADER & CONSOLE TABS */}
      <div className="space-y-4">
        <div className="bg-white border border-zinc-200/90 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Workspace Switcher */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
              <Boxes className="w-4 h-4 text-indigo-600" />
            </div>

            <div>
              <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                Active Workspace
              </div>
              <div className="relative inline-block mt-0.5">
                <select
                  value={selectedProjectId || ""}
                  onChange={(e) => setSelectedProjectId(e.target.value)}
                  className="appearance-none bg-zinc-50 hover:bg-zinc-100 border border-zinc-300 rounded-lg pl-3 pr-8 py-1.5 text-xs font-semibold text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer transition-colors shadow-2xs"
                >
                  {projects?.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-zinc-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowNewWorkspace(true)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 hover:text-indigo-800 bg-indigo-50/60 hover:bg-indigo-50 border border-indigo-200/60 rounded-lg px-2.5 py-1.5 transition-colors cursor-pointer ml-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New Workspace</span>
            </button>
          </div>

          {/* Quick Console Tabs */}
          <div className="flex items-center gap-1.5 bg-zinc-100/80 p-1 rounded-xl self-start md:self-auto border border-zinc-200/60">
            <Link
              to="/files"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-zinc-600 hover:text-zinc-900 transition-colors"
            >
              <Files className="w-3.5 h-3.5" />
              <span>Files</span>
              {files?.length > 0 && (
                <span className="ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] bg-zinc-100 text-zinc-700 font-bold">
                  {files.length}
                </span>
              )}
            </Link>

            <Link
              to="/keys"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white text-zinc-950 shadow-xs"
            >
              <Key className="w-3.5 h-3.5" />
              <span>API Keys</span>
              {apiKeys?.length > 0 && (
                <span className="ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] bg-zinc-100 text-zinc-700 font-bold">
                  {apiKeys.length}
                </span>
              )}
            </Link>

            <Link
              to="/api-docs"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
            >
              <span>Docs</span>
            </Link>
          </div>
        </div>

        {/* New Workspace Inline Creator */}
        {showNewWorkspace && (
          <div className="bg-indigo-50/60 border border-indigo-200/80 rounded-2xl p-4 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-indigo-950 font-medium">
              <span className="w-2 h-2 rounded-full bg-indigo-600" />
              <span>Create an isolated storage workspace for a new app or environment:</span>
            </div>

            <form onSubmit={handleCreateWorkspace} className="flex items-center gap-2 w-full sm:w-auto">
              <input
                type="text"
                autoFocus
                required
                placeholder="e.g. Mobile App Staging"
                value={newWorkspaceName}
                onChange={(e) => setNewWorkspaceName(e.target.value)}
                className="bg-white border border-indigo-200 rounded-lg px-3 py-1.5 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full sm:w-56 shadow-2xs"
              />
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-3 py-1.5 text-xs font-semibold shrink-0 cursor-pointer transition-colors shadow-xs"
              >
                Create
              </button>
              <button
                type="button"
                onClick={() => setShowNewWorkspace(false)}
                className="text-zinc-400 hover:text-zinc-700 p-1 rounded-lg"
                title="Cancel"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* 2. API KEYS SECTION */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-zinc-950 font-heading">
              Public API Keys
            </h1>
            <p className="text-xs sm:text-sm text-zinc-500 mt-1">
              Include this key in the{" "}
              <code className="bg-zinc-100 text-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
                x-api-key
              </code>{" "}
              header of your secondary apps, frontend forms, or terminal scripts.
            </p>
          </div>

          {/* Generate Key Form */}
          <form
            onSubmit={handleCreateKey}
            className="flex items-center gap-2 w-full sm:w-auto"
          >
            <input
              type="text"
              placeholder="Key label (e.g. Mobile App)..."
              value={newKeyName}
              onChange={(e) => setNewKeyName(e.target.value)}
              className="bg-white border border-zinc-200 rounded-xl px-3.5 py-2 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full sm:w-56 shadow-2xs"
            />
            <button
              type="submit"
              className="bg-zinc-950 hover:bg-zinc-800 text-white rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer shrink-0 transition-all inline-flex items-center gap-1.5 shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Generate Key</span>
            </button>
          </form>
        </div>

        {/* Keys List */}
        <div className="space-y-4">
          {apiKeys?.length === 0 ? (
            <div className="bg-white border border-dashed border-zinc-200 rounded-3xl p-12 text-center">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center mx-auto mb-4 text-indigo-600">
                <Key className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-zinc-950 mb-1">
                No API keys in this workspace
              </h3>
              <p className="text-xs text-zinc-500 mb-6 max-w-sm mx-auto leading-relaxed">
                Generate a public key to start uploading assets from your code.
              </p>
              <button
                onClick={() => createKey("Primary Public Key")}
                className="bg-zinc-950 hover:bg-zinc-800 text-white rounded-full px-5 py-2.5 text-xs font-semibold cursor-pointer inline-flex items-center gap-2 shadow-xs transition-all"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Generate Primary Key</span>
              </button>
            </div>
          ) : (
            apiKeys?.map((k) => {
              const isVisible = visibleKeys[k.id];
              const maskedKey =
                k.key.slice(0, 12) + "••••••••••••" + k.key.slice(-4);

              return (
                <div
                  key={k.id}
                  className="bg-white border border-zinc-200/90 rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-zinc-300 transition-all shadow-xs"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
                        <Key className="w-3.5 h-3.5 text-indigo-600" />
                      </div>
                      <span className="text-sm font-bold text-zinc-950">
                        {k.name}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/60 px-2 py-0.5 rounded-full uppercase tracking-wider">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Active
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-indigo-900 bg-indigo-50/70 border border-indigo-100/90 px-3 py-1.5 rounded-lg select-all">
                        {isVisible ? k.key : maskedKey}
                      </span>

                      <button
                        type="button"
                        onClick={() => toggleVisibility(k.id)}
                        className="text-zinc-400 hover:text-zinc-700 p-1 rounded-lg transition-colors cursor-pointer"
                        title={isVisible ? "Hide key" : "Reveal full key"}
                      >
                        {isVisible ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>

                      <span className="text-[11px] text-zinc-400 ml-1">
                        Created{" "}
                        {new Date(k.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 w-full md:w-auto justify-end pt-2 md:pt-0 border-t md:border-t-0 border-zinc-100">
                    <button
                      onClick={() => handleCopyKey(k.key, k.id)}
                      className="inline-flex items-center gap-1.5 bg-white hover:bg-zinc-100 text-zinc-800 border border-zinc-300 rounded-lg px-3.5 py-1.5 text-xs font-semibold cursor-pointer transition-colors shadow-2xs"
                    >
                      {copiedKeyId === k.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700 font-bold">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-zinc-500" />
                          <span>Copy Key</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => handleRevoke(k.id, k.name)}
                      disabled={revokingId === k.id}
                      className="inline-flex items-center gap-1.5 text-rose-600 hover:bg-rose-50 border border-rose-200/80 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors disabled:opacity-50"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Revoke</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Integration Quick Hint */}
        <div className="bg-zinc-950 text-white rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-zinc-800 flex items-center justify-center shrink-0">
              <Terminal className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <div className="text-xs font-bold text-white mb-0.5">
                1-Line Integration Header
              </div>
              <div className="text-[11px] text-zinc-400 font-mono">
                Header: <span className="text-emerald-400 font-semibold">x-api-key: {apiKeys?.[0]?.key || "pk_live_..."}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() =>
              handleCopyKey(
                apiKeys?.[0]?.key || "pk_live_sample_key",
                "bottom-hint"
              )
            }
            className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors shrink-0 flex items-center gap-1.5"
          >
            {copiedKeyId === "bottom-hint" ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Header</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
