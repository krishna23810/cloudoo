import React from "react";
import WorkspaceBar from "../components/dashboard/WorkspaceBar.jsx";
import OverviewTab from "../components/dashboard/OverviewTab.jsx";
import ApiKeysTab from "../components/dashboard/ApiKeysTab.jsx";
import FilesTab from "../components/dashboard/FilesTab.jsx";
import SnippetsTab from "../components/dashboard/SnippetsTab.jsx";

export default function DashboardPage({
  activeTab,
  onSelectTab,
  projects,
  selectedProjectId,
  onSelectProject,
  onCreateProject,
  apiKeys,
  files,
  stats,
  isUploading,
  uploadMessage,
  copiedKeyId,
  copiedFileId,
  copiedSnippet,
  onFileUpload,
  onCopyKey,
  onCreateKey,
  onDeleteKey,
  onCopyLink,
  onDeleteFile,
  onCopySnippet,
}) {
  return (
    <section className="max-w-[1060px] mx-auto px-6 pb-20 pt-4">
      <WorkspaceBar
        projects={projects}
        selectedProjectId={selectedProjectId}
        onSelectProject={onSelectProject}
        onCreateProject={onCreateProject}
      />

      {activeTab === "overview" && (
        <OverviewTab
          apiKeysCount={apiKeys.length}
          filesCount={files.length}
          isUploading={isUploading}
          uploadMessage={uploadMessage}
          onFileUpload={onFileUpload}
          onSelectTab={onSelectTab}
        />
      )}

      {activeTab === "keys" && (
        <ApiKeysTab
          apiKeys={apiKeys}
          copiedKeyId={copiedKeyId}
          onCopyKey={onCopyKey}
          onCreateKey={onCreateKey}
          onDeleteKey={onDeleteKey}
        />
      )}

      {activeTab === "files" && (
        <FilesTab
          files={files}
          isUploading={isUploading}
          uploadMessage={uploadMessage}
          copiedFileId={copiedFileId}
          onFileUpload={onFileUpload}
          onCopyLink={onCopyLink}
          onDeleteFile={onDeleteFile}
        />
      )}

      {activeTab === "snippets" && (
        <SnippetsTab
          apiKey={apiKeys[0]?.key}
          copiedSnippet={copiedSnippet}
          onCopySnippet={onCopySnippet}
        />
      )}
    </section>
  );
}
