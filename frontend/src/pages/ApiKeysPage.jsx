import React, { useState } from "react";
import { useCloud } from "../context/CloudContext.jsx";
import WorkspaceBar from "../components/dashboard/WorkspaceBar.jsx";
import ApiKeysTab from "../components/dashboard/ApiKeysTab.jsx";

export default function ApiKeysPage() {
  const {
    projects,
    selectedProjectId,
    setSelectedProjectId,
    createProject,
    apiKeys,
    createKey,
    deleteKey,
  } = useCloud();

  const [copiedKeyId, setCopiedKeyId] = useState(null);

  const handleCopyKey = (key, id) => {
    navigator.clipboard.writeText(key);
    setCopiedKeyId(id);
    setTimeout(() => setCopiedKeyId(null), 2000);
  };

  return (
    <section className="max-w-[1060px] mx-auto px-6 py-10 flex-1">
      <WorkspaceBar
        projects={projects}
        selectedProjectId={selectedProjectId}
        onSelectProject={setSelectedProjectId}
        onCreateProject={createProject}
      />

      <ApiKeysTab
        apiKeys={apiKeys}
        copiedKeyId={copiedKeyId}
        onCopyKey={handleCopyKey}
        onCreateKey={createKey}
        onDeleteKey={deleteKey}
      />
    </section>
  );
}
