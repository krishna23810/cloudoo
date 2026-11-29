import React, { useState } from "react";
import { useCloud } from "../context/CloudContext.jsx";
import WorkspaceBar from "../components/dashboard/WorkspaceBar.jsx";
import FilesTab from "../components/dashboard/FilesTab.jsx";

export default function FilesPage() {
  const {
    projects,
    selectedProjectId,
    setSelectedProjectId,
    createProject,
    files,
    isUploading,
    uploadMessage,
    uploadFile,
    deleteFile,
  } = useCloud();

  const [copiedFileId, setCopiedFileId] = useState(null);

  const handleCopyLink = (url, id) => {
    navigator.clipboard.writeText(url);
    setCopiedFileId(id);
    setTimeout(() => setCopiedFileId(null), 2000);
  };

  return (
    <section className="max-w-[1060px] mx-auto px-6 py-10 flex-1">
      <WorkspaceBar
        projects={projects}
        selectedProjectId={selectedProjectId}
        onSelectProject={setSelectedProjectId}
        onCreateProject={createProject}
      />

      <FilesTab
        files={files}
        isUploading={isUploading}
        uploadMessage={uploadMessage}
        copiedFileId={copiedFileId}
        onFileUpload={(e) => uploadFile(e.target.files?.[0])}
        onCopyLink={handleCopyLink}
        onDeleteFile={deleteFile}
      />
    </section>
  );
}
