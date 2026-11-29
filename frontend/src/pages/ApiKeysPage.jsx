import React, { useState } from "react";
import {
  Plus,
  Key,
  Copy,
  Check,
  Trash2,
  Eye,
  EyeOff,
  Terminal,
  ShieldCheck,
  Link2,
  CalendarDays,
  Code2,
  ChevronDown,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { useCloud } from "../context/CloudContext.jsx";

export default function ApiKeysPage() {
  const {
    projects,
    selectedProjectId,
    apiKeys,
    createKey,
    deleteKey,
    isLoading,
  } = useCloud();

  const [newKeyName, setNewKeyName] = useState("");
  const [copiedKeyId, setCopiedKeyId] = useState(null);
  const [visibleKeys, setVisibleKeys] = useState({});
  const [revokingId, setRevokingId] = useState(null);
  const [expandedKeySnippet, setExpandedKeySnippet] = useState(null);
  const [terminalTab, setTerminalTab] = useState("curl"); // 'curl', 'js', 'python'

  const activeProject = projects?.find((p) => p.id === selectedProjectId);
  const activeKey = apiKeys?.[0];

  const handleCopyKey = (text, id) => {
    if (!text) return;
    navigator.clipboard?.writeText(text);
    setCopiedKeyId(id);
    setTimeout(() => setCopiedKeyId(null), 2000);
  };

  const handleCreateKey = (event) => {
    event.preventDefault();
    createKey(newKeyName.trim() || "Public API Key");
    setNewKeyName("");
  };

  const toggleVisibility = (id) => {
    setVisibleKeys((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleRevoke = async (id, name) => {
    const confirmed = window.confirm(
      `Are you sure you want to revoke "${name}"?\n\nAny application using this key will immediately receive 401 Unauthorized.`
    );

    if (!confirmed) return;
    setRevokingId(id);
    try {
      await deleteKey(id);
    } finally {
      setRevokingId(null);
    }
  };

  const maskKey = (key) => {
    if (!key) return "pk_live_...";
    if (key.length <= 16) {
      return `${key.slice(0, 4)}••••••••••••`;
    }
    return `${key.slice(0, 12)}••••••••••••${key.slice(-4)}`;
  };

  // Base API upload endpoint
  const uploadApiUrl = `${import.meta.env.VITE_API_URL || "https://cloudoo-api.oddsteal.tech"}/v1/files/upload`;

  return (
    <section className="w-full max-w-6xl mx-auto px-4 sm:px-8 py-6 sm:py-10 flex-1 space-y-6 mb-30 min-w-0">
      {/* 1. TOP HEADER & INLINE GENERATE FORM */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-5 pb-1">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink font-heading">
              Public API Keys
            </h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-lavender text-purple border border-purple/20">
              {apiKeys?.length || 0} {apiKeys?.length === 1 ? "Key" : "Keys"}
            </span>
          </div>
          <p className="text-sm text-muted mt-1 max-w-xl">
            Authenticate uploads from frontend apps, mobile clients, and terminal scripts via the{" "}
            <code className="font-mono text-xs bg-paper border border-ink/10 px-1.5 py-0.5 rounded text-purple font-semibold">
              x-api-key
            </code>{" "}
            header for{" "}
            <span className="font-semibold text-ink">
              {activeProject?.name || "current workspace"}
            </span>
            .
          </p>
        </div>

        {/* Generate Key Form */}
        <form
          onSubmit={handleCreateKey}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full lg:w-auto"
        >
          <input
            type="text"
            placeholder="Key name (e.g. Mobile App Staging)"
            value={newKeyName}
            onChange={(e) => setNewKeyName(e.target.value)}
            className="bg-white border border-ink/15 rounded-full px-4 py-2 text-xs sm:text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-purple focus:border-transparent w-full sm:w-64 shadow-2xs transition-all"
          />

          <button
            type="submit"
            className="bg-ink hover:bg-mint hover:text-ink text-white rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold cursor-pointer shrink-0 transition-all duration-200 inline-flex items-center justify-center gap-2 shadow-md hover:shadow-mint/20"
          >
            <Plus className="w-4 h-4" />
            <span>Generate Key</span>
          </button>
        </form>
      </div>

      {/* 2. COMPACT STAT & INTEGRATION BAR (Height-efficient) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {/* Metric 1: Active Keys */}
        <div className="bg-white border border-ink/10 rounded-2xl p-4 flex items-center justify-between shadow-2xs hover:border-ink/20 transition-all">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-muted uppercase tracking-wider">
              Active Credentials
            </span>
            <div className="text-xl font-bold tracking-tight text-ink">
              {apiKeys?.length ?? 0}
            </div>
            <div className="text-[11px] text-muted truncate max-w-[200px]">
              Scoped to {activeProject?.name || "Workspace"}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple/10 border border-purple/20 flex items-center justify-center text-purple">
            <Key className="w-5 h-5" />
          </div>
        </div>

        {/* Metric 2: Auth Header */}
        <div className="bg-white border border-ink/10 rounded-2xl p-4 flex items-center justify-between shadow-2xs hover:border-ink/20 transition-all">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-muted uppercase tracking-wider">
              Header Authentication
            </span>
            <div className="text-xl font-bold font-mono tracking-tight text-purple flex items-center gap-2">
              <span>x-api-key</span>
              <button
                type="button"
                onClick={() => handleCopyKey("x-api-key", "header-name")}
                className="text-muted hover:text-purple p-1 transition-colors cursor-pointer"
                title="Copy header name"
              >
                {copiedKeyId === "header-name" ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
            <div className="text-[11px] text-muted">
              Pass in HTTP headers for upload requests
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
            <Terminal className="w-5 h-5" />
          </div>
        </div>

        {/* Metric 3: Security & Scoping */}
        <div className="bg-white border border-ink/10 rounded-2xl p-4 flex items-center justify-between shadow-2xs hover:border-ink/20 transition-all">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-muted uppercase tracking-wider">
              Access Control
            </span>
            <div className="text-xl font-bold tracking-tight text-ink flex items-center gap-2">
              <span>Public Scoped</span>
              <span className="w-2 h-2 rounded-full bg-mint" />
            </div>
            <div className="text-[11px] text-muted">
              Client-safe • Rotate or revoke anytime
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
            <ShieldCheck className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* 3. API KEYS LIST (The Hero Section) */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="bg-white border border-ink/10 rounded-3xl p-16 flex flex-col min-h-[300px] items-center justify-center space-y-3 shadow-2xs ">
            <div className="w-8 h-8 rounded-full border-2 border-purple/20 border-t-purple animate-spin" />
            <p className="text-xl font-semibold text-muted font-heading tracking-wide">
              Fetching API credentials...
            </p>
          </div>
        ) : apiKeys?.length === 0 ? (
          <div className="bg-white border border-dashed border-ink/15 rounded-3xl p-12 sm:p-16 text-center shadow-2xs">
            <div className="w-14 h-14 rounded-2xl bg-lavender flex items-center justify-center mx-auto mb-4 text-purple">
              <Key className="w-6 h-6" />
            </div>

            <h3 className="text-lg font-bold text-ink mb-1 font-heading">
              No API keys in this workspace
            </h3>

            <p className="text-xs sm:text-sm text-muted mb-6 max-w-md mx-auto leading-relaxed">
              Generate a public key to start uploading assets from your code,
              frontend forms, or terminal scripts.
            </p>

            <button
              onClick={() => createKey("Primary Public Key")}
              className="bg-ink hover:bg-mint hover:text-ink text-white rounded-full px-5 py-2.5 text-xs font-semibold cursor-pointer inline-flex items-center gap-2 shadow-md transition-all duration-200"
            >
              <Plus className="w-4 h-4" />
              <span>Generate Primary Key</span>
            </button>
          </div>
        ) : (
          apiKeys?.map((apiKey) => {
            const isVisible = visibleKeys[apiKey.id];
            const isCopied = copiedKeyId === apiKey.id;
            const isSnippetOpen = expandedKeySnippet === apiKey.id;

            return (
              <div
                key={apiKey.id}
                className="bg-white border border-ink/10 rounded-2xl p-5 sm:p-6 transition-all shadow-2xs hover:border-ink/20 hover:shadow-md space-y-4"
              >
                {/* Key Header & Controls */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                  {/* Left: Key Identity & Key String */}
                  <div className="space-y-2.5 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-lavender flex items-center justify-center text-purple shrink-0">
                        <Key className="w-4 h-4" />
                      </div>

                      <span className="text-base font-bold text-ink">
                        {apiKey.name}
                      </span>

                      <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/70 px-2 py-0.5 rounded-full uppercase tracking-wider">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Active
                      </span>

                      <span className="text-xs text-muted font-medium hidden sm:inline-block">
                        • {activeProject?.name || "Workspace"}
                      </span>
                    </div>

                    {/* Masked Key Display Box */}
                    <div className="flex flex-wrap items-center gap-2">
                      <code
                        className={`font-mono text-xs font-semibold px-3 py-1.5 rounded-xl border select-all transition-colors ${isVisible
                          ? "bg-white text-ink border-ink/20"
                          : "bg-paper text-ink/80 border-ink/10"
                          }`}
                      >
                        {isVisible ? apiKey.key : maskKey(apiKey.key)}
                      </code>

                      {/* Reveal Toggle */}
                      <button
                        type="button"
                        onClick={() => toggleVisibility(apiKey.id)}
                        className="text-muted hover:text-ink hover:bg-paper p-1.5 rounded-lg transition-colors cursor-pointer"
                        title={isVisible ? "Hide full key" : "Reveal full key"}
                      >
                        {isVisible ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>

                      {/* Date */}
                      <span className="inline-flex items-center gap-1 text-[11px] text-muted ml-1">
                        <CalendarDays className="w-3 h-3" />
                        Created{" "}
                        {new Date(apiKey.createdAt).toLocaleDateString(
                          "en-US",
                          {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          }
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center gap-2 w-full lg:w-auto justify-start lg:justify-end pt-3 lg:pt-0 border-t border-ink/5 lg:border-t-0">
                    {/* Copy Key Button */}
                    <button
                      onClick={() => handleCopyKey(apiKey.key, apiKey.id)}
                      className="inline-flex items-center gap-1.5 bg-white hover:bg-paper text-ink border border-ink/15 rounded-xl px-3.5 py-1.5 text-xs font-semibold cursor-pointer transition-colors shadow-2xs"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-muted" />
                          <span>Copy Key</span>
                        </>
                      )}
                    </button>

                    {/* Quick Code Drawer Toggle */}
                    <button
                      onClick={() =>
                        setExpandedKeySnippet(
                          isSnippetOpen ? null : apiKey.id
                        )
                      }
                      className={`inline-flex items-center gap-1.5 border rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors shadow-2xs ${isSnippetOpen
                        ? "bg-lavender text-purple border-purple/30"
                        : "bg-white hover:bg-paper text-ink border-ink/15"
                        }`}
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      <span>Code</span>
                      {isSnippetOpen ? (
                        <ChevronDown className="w-3.5 h-3.5 text-purple" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-muted" />
                      )}
                    </button>

                    {/* Revoke Button */}
                    <button
                      onClick={() => handleRevoke(apiKey.id, apiKey.name)}
                      disabled={revokingId === apiKey.id}
                      className="inline-flex items-center gap-1 text-rose-600 hover:bg-rose-50 border border-rose-200/80 rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors disabled:opacity-50"
                      title="Permanently revoke this key"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>
                        {revokingId === apiKey.id ? "Revoking..." : "Revoke"}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Inline Ready-to-use Code Drawer for this specific key */}
                {isSnippetOpen && (
                  <div className="pt-3 border-t border-ink/5 animate-in fade-in duration-150">
                    <div className="bg-ink text-white rounded-2xl p-4 font-mono text-xs space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
                          <Terminal className="w-3.5 h-3.5 text-mint" />
                          Quick cURL with this Key
                        </span>
                        <button
                          onClick={() =>
                            handleCopyKey(
                              `curl -X POST ${uploadApiUrl} \\\n  -H "x-api-key: ${apiKey.key}" \\\n  -F "file=@yourfile.jpg"`,
                              `snippet-${apiKey.id}`
                            )
                          }
                          className="bg-white/10 hover:bg-white/20 text-white rounded-lg px-2.5 py-1 text-[11px] font-semibold cursor-pointer flex items-center gap-1 transition-colors"
                        >
                          {copiedKeyId === `snippet-${apiKey.id}` ? (
                            <>
                              <Check className="w-3 h-3 text-mint" />
                              <span className="text-mint font-bold">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy Command</span>
                            </>
                          )}
                        </button>
                      </div>

                      <pre className="text-zinc-300 leading-relaxed overflow-x-auto p-2 bg-black/40 rounded-xl">
                        {`curl -X POST ${uploadApiUrl} \\
  -H "x-api-key: ${apiKey.key}" \\
  -F "file=@yourfile.jpg"`}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* 4. FAST MULTI-LANGUAGE DEVELOPER TERMINAL */}
      <div className="bg-ink text-white rounded-3xl overflow-hidden shadow-xl">
        {/* Terminal Header */}
        <div className="p-5 sm:p-6 border-b border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-ink">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center shrink-0">
              <Terminal className="w-4.5 h-4.5 text-mint" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                Upload in One Request
              </h3>
              <p className="text-xs text-zinc-400">
                Send multipart upload requests to the Cloudoo storage gateway
              </p>
            </div>
          </div>

          {/* Language Switcher Tabs */}
          <div className="flex items-center gap-1 bg-white/10 p-1 rounded-xl">
            {[
              { id: "curl", label: "cURL" },
              { id: "js", label: "JavaScript (Fetch)" },
              { id: "python", label: "Python" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setTerminalTab(tab.id)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${terminalTab === tab.id
                  ? "bg-white text-ink shadow-xs"
                  : "text-zinc-300 hover:text-white"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Terminal Code Body */}
        <div className="p-5 sm:p-6 space-y-4">
          <div className="relative">
            <button
              onClick={() => {
                let code = "";
                const key = activeKey?.key || "pk_live_your_key_here";
                if (terminalTab === "curl") {
                  code = `curl -X POST ${uploadApiUrl} \\\n  -H "x-api-key: ${key}" \\\n  -F "file=@profile.png"`;
                } else if (terminalTab === "js") {
                  code = `const formData = new FormData();\nformData.append("file", fileInput.files[0]);\n\nconst res = await fetch("${uploadApiUrl}", {\n  method: "POST",\n  headers: { "x-api-key": "${key}" },\n  body: formData,\n});\nconst { fileUrl } = await res.json();\nconsole.log("Uploaded CDN link:", fileUrl);`;
                } else if (terminalTab === "python") {
                  code = `import requests\n\nurl = "${uploadApiUrl}"\nheaders = {"x-api-key": "${key}"}\nfiles = {"file": open("profile.png", "rb")}\n\nresponse = requests.post(url, headers=headers, files=files)\nprint(response.json()["fileUrl"])`;
                }
                handleCopyKey(code, "terminal-code");
              }}
              className="absolute right-3 top-3 bg-white/10 hover:bg-white/20 text-white rounded-lg px-2.5 py-1 text-xs font-semibold cursor-pointer inline-flex items-center gap-1 transition-colors"
            >
              {copiedKeyId === "terminal-code" ? (
                <>
                  <Check className="w-3.5 h-3.5 text-mint" />
                  <span className="text-mint font-bold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Code</span>
                </>
              )}
            </button>

            <pre className="text-xs sm:text-sm font-mono leading-relaxed overflow-x-auto text-zinc-300 p-4 bg-black/50 rounded-2xl border border-white/5">
              {terminalTab === "curl" &&
                `curl -X POST ${uploadApiUrl} \\
  -H "x-api-key: ${activeKey?.key || "pk_live_your_key_here"}" \\
  -F "file=@profile.png"`}

              {terminalTab === "js" &&
                `const formData = new FormData();
formData.append("file", fileInput.files[0]);

const res = await fetch("${uploadApiUrl}", {
  method: "POST",
  headers: {
    "x-api-key": "${activeKey?.key || "pk_live_your_key_here"}"
  },
  body: formData,
});

const data = await res.json();
console.log("Live CDN Link:", data.fileUrl);`}

              {terminalTab === "python" &&
                `import requests

url = "${uploadApiUrl}"
headers = {
    "x-api-key": "${activeKey?.key || "pk_live_your_key_here"}"
}
files = {"file": open("profile.png", "rb")}

response = requests.post(url, headers=headers, files=files)
print("Live CDN Link:", response.json()["fileUrl"])`}
            </pre>
          </div>

          {/* Expected Response */}
          <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-zinc-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-mint" />
              Returns instant 200 OK with permanent Cloudflare R2 CDN URL
            </span>
            <code className="text-mint font-mono">
              &#123; "success": true, "fileUrl": "https://pub-.../profile.png" &#125;
            </code>
          </div>
        </div>
      </div>
    </section>
  );
}
