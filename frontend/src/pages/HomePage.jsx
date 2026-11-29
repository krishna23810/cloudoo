import React from "react";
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
      <StorageHero
        user={user}
        health={health}
        stats={stats}
        onOpenAuth={setAuthModal}
      />

      {user && (
        <section className="max-w-[1060px] mx-auto px-6 pb-20 pt-2">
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
      )}
    </div>
  );
}
