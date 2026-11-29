import React, { createContext, useContext, useState, useEffect } from "react";
import { api } from "../api.js";

const CloudContext = createContext(null);

export function CloudProvider({ children }) {
  const [user, setUser] = useState(api.auth.getUser());
  const [isLoading, setIsLoading] = useState(Boolean(api.auth.getUser()));
  const [health, setHealth] = useState({ status: "checking...", storageProvider: "Loading..." });

  // Storage data
  const [stats, setStats] = useState({ totalFiles: 0, totalMB: 0, totalKeys: 0, totalProjects: 0 });
  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [apiKeys, setApiKeys] = useState([]);
  const [files, setFiles] = useState([]);

  // Upload state
  const [isUploading, setIsUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");

  // Auth modal state
  const [authModal, setAuthModal] = useState(null); // 'login' | 'register' | null

  useEffect(() => {
    api.health.check().then(setHealth);
  }, []);

  useEffect(() => {
    if (user) {
      loadAllData();
    }
  }, [user, selectedProjectId]);

  const loadAllData = async () => {
    setIsLoading(true);
    try {
      const [projList, statsData] = await Promise.all([
        api.projects.list(),
        api.files.getStats(),
      ]);
      setProjects(projList);
      setStats(statsData);

      let currentProjId = selectedProjectId;
      if (!currentProjId && projList.length > 0) {
        currentProjId = projList[0].id;
        setSelectedProjectId(currentProjId);
      }

      if (currentProjId) {
        const [keysList, filesList] = await Promise.all([
          api.keys.list(currentProjId),
          api.files.list(currentProjId),
        ]);
        setApiKeys(keysList);
        setFiles(filesList);
      }
    } catch (err) {
      console.error("Cloud data load error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email, password) => {
    const res = await api.auth.login(email, password);
    setUser(res.user);
    setAuthModal(null);
    return res;
  };

  const register = async (email, password, name) => {
    const res = await api.auth.register(email, password, name);
    setUser(res.user);
    setAuthModal(null);
    return res;
  };

  const logout = () => {
    api.auth.logout();
    setUser(null);
    setProjects([]);
    setApiKeys([]);
    setFiles([]);
    setSelectedProjectId("");
    setIsLoading(false);
  };

  const createProject = async (name) => {
    try {
      const proj = await api.projects.create(name);
      await loadAllData();
      setSelectedProjectId(proj.id);
      return proj;
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  const createKey = async (name) => {
    if (!selectedProjectId) return alert("Select or create a workspace first.");
    try {
      const key = await api.keys.create(selectedProjectId, name || "Public Key");
      await loadAllData();
      return key;
    } catch (err) {
      alert("Error creating key: " + err.message);
    }
  };

  const deleteKey = async (id) => {
    if (!confirm("Revoke this API key? Applications using it will lose access.")) return;
    try {
      await api.keys.delete(id);
      await loadAllData();
    } catch (err) {
      alert("Error revoking key: " + err.message);
    }
  };

  const uploadFile = async (file) => {
    if (!file) return;
    setIsUploading(true);
    setUploadMessage("Streaming to Cloudflare R2...");
    try {
      const res = await api.files.upload(file, selectedProjectId);
      setUploadMessage(`Uploaded "${file.name}" successfully!`);
      setTimeout(() => setUploadMessage(""), 4000);
      await loadAllData();
      return res;
    } catch (err) {
      alert("Upload failed: " + err.message);
      setUploadMessage("");
    } finally {
      setIsUploading(false);
    }
  };

  const deleteFile = async (id) => {
    if (!confirm("Permanently delete this file?")) return;
    try {
      await api.files.delete(id);
      await loadAllData();
    } catch (err) {
      alert("Error deleting file: " + err.message);
    }
  };

  const value = {
    user,
    isLoading,
    health,
    stats,
    projects,
    selectedProjectId,
    setSelectedProjectId,
    apiKeys,
    files,
    isUploading,
    uploadMessage,
    authModal,
    setAuthModal,
    login,
    register,
    logout,
    createProject,
    createKey,
    deleteKey,
    uploadFile,
    deleteFile,
    refreshData: loadAllData,
  };

  return <CloudContext.Provider value={value}>{children}</CloudContext.Provider>;
}

export function useCloud() {
  const context = useContext(CloudContext);
  if (!context) {
    throw new Error("useCloud must be used within a CloudProvider");
  }
  return context;
}
