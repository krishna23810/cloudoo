import React from "react";
import { Link } from "react-router";
import { useCloud } from "../context/CloudContext.jsx";
import StorageHero from "../components/dashboard/StorageHero.jsx";
import WorkspaceBar from "../components/dashboard/WorkspaceBar.jsx";
import OverviewTab from "../components/dashboard/OverviewTab.jsx";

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

  return (
    <div className="flex-1">
      {/* Product Hero & Storage Features */}
      <StorageHero
        user={user}
        health={health}
        stats={stats}
        onOpenAuth={setAuthModal}
      />

      {/* Logged In: Live Workspace & Upload Center */}
      {user ? (
        <section className="max-w-[1060px] mx-auto px-6 pb-20 pt-2">
          <div className="border-t border-zinc-100 pt-8 mb-6">
            <h2 className="text-xl font-bold tracking-tight text-zinc-950 mb-1">
              Your Storage Console
            </h2>
            <p className="text-xs text-zinc-500">
              Manage workspaces, monitor storage consumption, and upload assets directly.
            </p>
          </div>

          <WorkspaceBar
            projects={projects}
            selectedProjectId={selectedProjectId}
            onSelectProject={setSelectedProjectId}
            onCreateProject={createProject}
          />

          <OverviewTab
            apiKeysCount={apiKeys.length}
            filesCount={files.length}
            isUploading={isUploading}
            uploadMessage={uploadMessage}
            onFileUpload={(e) => uploadFile(e.target.files?.[0])}
          />
        </section>
      ) : (
        /* Logged Out: How It Works Section */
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
