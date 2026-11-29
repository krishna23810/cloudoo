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
  AlertTriangle,
  Link2,
  CalendarDays,
} from "lucide-react";
import { useCloud } from "../context/CloudContext.jsx";

export default function ApiKeysPage() {
  const {
    apiKeys,
    createKey,
    deleteKey,
  } = useCloud();

  const [newKeyName, setNewKeyName] = useState("");
  const [copiedKeyId, setCopiedKeyId] = useState(null);
  const [visibleKeys, setVisibleKeys] = useState({});
  const [revokingId, setRevokingId] = useState(null);

  const activeKey = apiKeys?.[0];

  const handleCopyKey = (key, id) => {
    if (!key) return;

    navigator.clipboard?.writeText(key);
    setCopiedKeyId(id);
    setTimeout(() => setCopiedKeyId(null), 2000);
  };

  const handleCreateKey = (event) => {
    event.preventDefault();

    createKey(newKeyName.trim() || "Default Key");
    setNewKeyName("");
  };

  const toggleVisibility = (id) => {
    setVisibleKeys((previous) => ({
      ...previous,
      [id]: !previous[id],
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

  return (
    <section className="max-w-[1160px] mx-auto px-5 sm:px-6 py-8 sm:py-10 flex-1 space-y-7">
      {/* Page heading */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-5">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/70 px-3 py-1.5 mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
            <span className="text-[11px] font-semibold tracking-wide text-indigo-700 uppercase">
              Developer credentials
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
            Public API keys
          </h1>

          <p className="text-sm text-zinc-600 mt-2 leading-relaxed">
            Create scoped public keys for each application, frontend form, or
            environment. Include the key in the{" "}
            <code className="bg-zinc-100 text-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
              x-api-key
            </code>{" "}
            header to authenticate upload requests.
          </p>
        </div>

        <form
          onSubmit={handleCreateKey}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full lg:w-auto"
        >
          <input
            type="text"
            placeholder="Key label (e.g. Mobile App)"
            value={newKeyName}
            onChange={(event) => setNewKeyName(event.target.value)}
            className="bg-white border border-zinc-300 rounded-xl px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full sm:w-64"
          />

          <button
            type="submit"
            className="bg-zinc-950 hover:bg-zinc-800 text-white rounded-xl px-4 py-2.5 text-sm font-semibold cursor-pointer shrink-0 transition-all inline-flex items-center justify-center gap-1.5 shadow-lg shadow-zinc-950/10"
          >
            <Plus className="w-4 h-4" />
            Generate key
          </button>
        </form>
      </div>

      {/* Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SummaryCard
          icon={<Key className="w-4 h-4 text-indigo-600" />}
          label="Active keys"
          value={apiKeys?.length ?? 0}
          description="Keys available in this workspace"
        />

        <SummaryCard
          icon={<Link2 className="w-4 h-4 text-emerald-600" />}
          label="Auth header"
          value="x-api-key"
          description="Required for upload requests"
        />

        <SummaryCard
          icon={<ShieldCheck className="w-4 h-4 text-amber-600" />}
          label="Security model"
          value="Public key"
          description="Safe for client-side integrations"
        />
      </div>

      {/* Security notice */}
      <div className="flex items-start gap-3 bg-amber-50/70 border border-amber-200 rounded-2xl p-4">
        <AlertTriangle className="w-4.5 h-4.5 text-amber-600 shrink-0 mt-0.5" />

        <div>
          <p className="text-sm font-semibold text-amber-900">
            Treat public keys as application credentials
          </p>

          <p className="text-xs text-amber-800 mt-1 leading-relaxed">
            Use a separate key for every app or environment. If a key is
            exposed, revoke it immediately and generate a replacement for the
            affected application.
          </p>
        </div>
      </div>

      {/* Keys list */}
      <div className="space-y-4">
        {apiKeys?.length === 0 ? (
          <div className="bg-white border border-dashed border-zinc-300 rounded-3xl p-12 sm:p-16 text-center">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center mx-auto mb-5 text-indigo-600">
              <Key className="w-6 h-6" />
            </div>

            <h3 className="text-lg font-bold text-zinc-950 mb-2">
              No API keys in this workspace
            </h3>

            <p className="text-sm text-zinc-500 mb-7 max-w-md mx-auto leading-relaxed">
              Generate a public key to start uploading assets from your
              applications, frontend forms, or terminal scripts.
            </p>

            <button
              onClick={() => createKey("Primary Public Key")}
              className="bg-zinc-950 hover:bg-zinc-800 text-white rounded-full px-5 py-3 text-sm font-semibold cursor-pointer inline-flex items-center gap-2 shadow-lg shadow-zinc-950/10 transition-all"
            >
              <Plus className="w-4 h-4" />
              Generate primary key
            </button>
          </div>
        ) : (
          apiKeys?.map((apiKey) => {
            const isVisible = visibleKeys[apiKey.id];
            const isCopied = copiedKeyId === apiKey.id;

            return (
              <div
                key={apiKey.id}
                className="bg-white border border-zinc-200 rounded-2xl p-5 sm:p-6 transition-all hover:border-zinc-300 hover:shadow-lg hover:shadow-zinc-950/5"
              >
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-5">
                  {/* Key details */}
                  <div className="space-y-3 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
                        <Key className="w-4 h-4 text-indigo-600" />
                      </div>

                      <span className="text-base font-semibold text-zinc-950">
                        {apiKey.name}
                      </span>

                      <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/70 px-2 py-0.5 rounded-full uppercase tracking-wider">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Active
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <code
                        className={`font-mono text-xs font-semibold px-3 py-2 rounded-xl border select-all transition-colors ${isVisible
                          ? "bg-white text-zinc-900 border-zinc-300"
                          : "bg-indigo-50/70 text-indigo-900 border-indigo-100"
                          }`}
                      >
                        {isVisible ? apiKey.key : maskKey(apiKey.key)}
                      </code>

                      <button
                        type="button"
                        onClick={() => toggleVisibility(apiKey.id)}
                        className="text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 p-2 rounded-lg transition-colors cursor-pointer"
                        title={
                          isVisible ? "Hide full key" : "Reveal full key"
                        }
                      >
                        {isVisible ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>

                      <span className="inline-flex items-center gap-1.5 text-[11px] text-zinc-400">
                        <CalendarDays className="w-3.5 h-3.5" />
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

                  {/* Actions */}
                  <div className="flex items-center gap-2 w-full lg:w-auto justify-start lg:justify-end pt-3 lg:pt-0 border-t border-zinc-100 lg:border-t-0">
                    <button
                      onClick={() => handleCopyKey(apiKey.key, apiKey.id)}
                      className="inline-flex items-center gap-1.5 bg-white hover:bg-zinc-100 text-zinc-800 border border-zinc-300 rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer transition-colors"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-zinc-500" />
                          <span>Copy key</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => handleRevoke(apiKey.id, apiKey.name)}
                      disabled={revokingId === apiKey.id}
                      className="inline-flex items-center gap-1.5 text-rose-600 hover:bg-rose-50 border border-rose-200/80 rounded-xl px-3 py-2 text-xs font-semibold cursor-pointer transition-colors disabled:opacity-50"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>
                        {revokingId === apiKey.id ? "Revoking..." : "Revoke"}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Integration example */}
      <div className="bg-zinc-950 text-white rounded-3xl overflow-hidden shadow-xl shadow-zinc-950/10">
        <div className="p-6 sm:p-7 border-b border-white/10">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center shrink-0">
                <Terminal className="w-4.5 h-4.5 text-emerald-400" />
              </div>

              <div>
                <h3 className="text-base font-semibold">
                  Start uploading in one request
                </h3>

                <p className="text-xs text-zinc-400 mt-1 max-w-md">
                  Add your public key to the request header and send a multipart
                  file upload to the Cloudoo gateway.
                </p>
              </div>
            </div>

            <button
              onClick={() =>
                handleCopyKey(
                  activeKey?.key || "pk_live_sample_key",
                  "integration-header"
                )
              }
              className="bg-white/10 hover:bg-white/15 border border-white/10 text-zinc-200 rounded-xl px-3.5 py-2 text-xs font-medium cursor-pointer transition-colors shrink-0 inline-flex items-center gap-1.5"
            >
              {copiedKeyId === "integration-header" ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy header</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-7">
          <div className="text-[10px] font-medium uppercase tracking-widest text-zinc-500 mb-3">
            cURL example
          </div>

          <pre className="text-[12px] leading-relaxed font-mono overflow-x-auto text-zinc-300">
            {`curl -X POST https://api.cloudoo.dev/v1/files/upload \\
  -H "x-api-key: ${activeKey?.key || "pk_live_..."}" \\
  -F "file=@profile.png"`}
          </pre>

          <div className="mt-6 pt-5 border-t border-white/10">
            <div className="text-[10px] font-medium uppercase tracking-widest text-zinc-500 mb-3">
              Expected response
            </div>

            <pre className="text-[12px] leading-relaxed font-mono overflow-x-auto text-emerald-300">
              {`{
  "success": true,
  "fileUrl": "https://cdn.cloudoo.dev/files/profile.png"
}`}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

function SummaryCard({ icon, label, value, description }) {
  return (
    <div className="bg-white border border-zinc-200 rounded-2xl p-5 transition-all hover:border-zinc-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-zinc-950/5">
      <div className="flex items-center justify-between mb-4">
        <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">
          {label}
        </span>

        <div className="w-8 h-8 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center justify-center">
          {icon}
        </div>
      </div>

      <div className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 break-all">
        {value}
      </div>

      <p className="text-xs text-zinc-500 mt-1">{description}</p>
    </div>
  );
}