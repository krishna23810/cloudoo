import React, { useState, useEffect } from "react";
import { api } from "./api.js";
import Header from "./components/layout/Header.jsx";
import Footer from "./components/layout/Footer.jsx";
import StorageHero from "./components/dashboard/StorageHero.jsx";
import AuthModal from "./components/auth/AuthModal.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";

export default function App() {
  const [user, setUser] = useState(api.auth.getUser());
  const [activeTab, setActiveTab] = useState("overview");
  const [health, setHealth] = useState({ status: "checking...", storageProvider: "Loading..." });

  // Data
  const [stats, setStats] = useState({ totalFiles: 0, totalMB: 0, totalKeys: 0, totalProjects: 0 });
  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [apiKeys, setApiKeys] = useState([]);
  const [files, setFiles] = useState([]);

  // UI state
  const [authMode, setAuthMode] = useState(null); // 'login' | 'register' | null
  const [isUploading, setIsUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");
  const [copiedKeyId, setCopiedKeyId] = useState(null);
  const [copiedFileId, setCopiedFileId] = useState(null);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  useEffect(() => {
    api.health.check().then(setHealth);
  }, []);

  useEffect(() => {
    if (user) {
      loadAllData();
    }
  }, [user, selectedProjectId]);

  const loadAllData = async () => {
    try {
      const [projList, statsData] = await Promise.all([
        api.projects.list(),
        api.files.getStats(),
      ]);
      setProjects(projList);
      setStats(statsData);

      if (!selectedProjectId && projList.length > 0) {
        setSelectedProjectId(projList[0].id);
      }

      const [keysList, filesList] = await Promise.all([
        api.keys.list(selectedProjectId),
        api.files.list(selectedProjectId),
      ]);
      setApiKeys(keysList);
      setFiles(filesList);
    } catch (err) {
      console.error("Data load error:", err);
    }
  };

  const handleLogin = async (email, password) => {
    const res = await api.auth.login(email, password);
    setUser(res.user);
  };

  const handleRegister = async (email, password, name) => {
    const res = await api.auth.register(email, password, name);
    setUser(res.user);
  };

  const handleLogout = () => {
    api.auth.logout();
    setUser(null);
    setApiKeys([]);
    setFiles([]);
    setProjects([]);
    setActiveTab("overview");
  };

  const handleCreateProject = async (name) => {
    try {
      const proj = await api.projects.create(name);
      await loadAllData();
      setSelectedProjectId(proj.id);
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  const handleCreateKey = async (name) => {
    if (!selectedProjectId) return alert("Select or create a project first.");
    try {
      await api.keys.create(selectedProjectId, name || "Public Key");
      await loadAllData();
    } catch (err) {
      alert("Error creating key: " + err.message);
    }
  };

  const handleDeleteKey = async (id) => {
    if (!confirm("Are you sure you want to revoke this API key? Apps using it will lose access.")) return;
    try {
      await api.keys.delete(id);
      await loadAllData();
    } catch (err) {
      alert("Error revoking key: " + err.message);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setUploadMessage("Uploading to Cloudflare R2...");
    try {
      await api.files.upload(file, selectedProjectId);
      setUploadMessage(`Uploaded "${file.name}" successfully!`);
      setTimeout(() => setUploadMessage(""), 4000);
      await loadAllData();
    } catch (err) {
      alert("Upload failed: " + err.message);
      setUploadMessage("");
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };

  const handleDeleteFile = async (id) => {
    if (!confirm("Delete this file permanently?")) return;
    try {
      await api.files.delete(id);
      await loadAllData();
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  const copyKey = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedKeyId(id);
    setTimeout(() => setCopiedKeyId(null), 2000);
  };

  const copyLink = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedFileId(id);
    setTimeout(() => setCopiedFileId(null), 2000);
  };

  const copySnippet = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Header
        user={user}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAuth={setAuthMode}
        onLogout={handleLogout}
        fileCount={stats.totalFiles}
      />

      <main className="flex-1">
        <StorageHero
          user={user}
          health={health}
          stats={stats}
          onOpenAuth={setAuthMode}
          onSelectTab={setActiveTab}
        />

        {user && (
          <DashboardPage
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            projects={projects}
            selectedProjectId={selectedProjectId}
            onSelectProject={setSelectedProjectId}
            onCreateProject={handleCreateProject}
            apiKeys={apiKeys}
            files={files}
            stats={stats}
            isUploading={isUploading}
            uploadMessage={uploadMessage}
            copiedKeyId={copiedKeyId}
            copiedFileId={copiedFileId}
            copiedSnippet={copiedSnippet}
            onFileUpload={handleFileUpload}
            onCopyKey={copyKey}
            onCreateKey={handleCreateKey}
            onDeleteKey={handleDeleteKey}
            onCopyLink={copyLink}
            onDeleteFile={handleDeleteFile}
            onCopySnippet={copySnippet}
          />
        )}
      </main>

      <Footer />

      <AuthModal
        authMode={authMode}
        onClose={() => setAuthMode(null)}
        onLogin={handleLogin}
        onRegister={handleRegister}
      />
    </div>
  );
}
