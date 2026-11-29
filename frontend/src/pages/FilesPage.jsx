import React, { useState, useMemo } from "react";
import { Link, useLocation } from "react-router";
import {
  Boxes,
  Plus,
  Files,
  Key,
  UploadCloud,
  Copy,
  Check,
  ExternalLink,
  Trash2,
  HardDrive,
  Search,
  FileText,
  Image as ImageIcon,
  Film,
  Music,
  Archive,
  File,
  X,
  ChevronDown,
} from "lucide-react";
import { useCloud } from "../context/CloudContext.jsx";

// Helper to determine clean human-readable badge and icon for any MIME type or filename
function getFileMeta(mimeType = "", fileName = "") {
  const mime = mimeType.toLowerCase();
  const ext = fileName.split(".").pop()?.toUpperCase() || "";

  if (mime.includes("image")) {
    return {
      type: ext || "IMAGE",
      icon: ImageIcon,
      color: "bg-emerald-50 text-emerald-700 border-emerald-200",
      isImage: true,
    };
  }
  if (mime.includes("pdf")) {
    return {
      type: "PDF",
      icon: FileText,
      color: "bg-rose-50 text-rose-700 border-rose-200",
      isImage: false,
    };
  }
  if (
    mime.includes("wordprocessingml") ||
    mime.includes("msword") ||
    ext === "DOCX" ||
    ext === "DOC"
  ) {
    return {
      type: "DOCX",
      icon: FileText,
      color: "bg-blue-50 text-blue-700 border-blue-200",
      isImage: false,
    };
  }
  if (
    mime.includes("spreadsheetml") ||
    mime.includes("excel") ||
    ext === "XLSX" ||
    ext === "CSV"
  ) {
    return {
      type: ext || "SHEET",
      icon: FileText,
      color: "bg-emerald-50 text-emerald-800 border-emerald-200",
      isImage: false,
    };
  }
  if (mime.includes("video")) {
    return {
      type: ext || "VIDEO",
      icon: Film,
      color: "bg-purple-50 text-purple-700 border-purple-200",
      isImage: false,
    };
  }
  if (mime.includes("audio")) {
    return {
      type: ext || "AUDIO",
      icon: Music,
      color: "bg-amber-50 text-amber-700 border-amber-200",
      isImage: false,
    };
  }
  if (mime.includes("zip") || mime.includes("tar") || mime.includes("compressed")) {
    return {
      type: ext || "ZIP",
      icon: Archive,
      color: "bg-zinc-100 text-zinc-700 border-zinc-200",
      isImage: false,
    };
  }

  return {
    type: ext || "FILE",
    icon: File,
    color: "bg-zinc-100 text-zinc-700 border-zinc-200",
    isImage: false,
  };
}

// Clean readable byte size formatting
function formatBytes(bytes) {
  if (!bytes || bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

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
    apiKeys,
  } = useCloud();

  // Local component states
  const [copiedFileId, setCopiedFileId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [deletingId, setDeletingId] = useState(null);
  const [showNewWorkspace, setShowNewWorkspace] = useState(false);
  const [newWorkspaceName, setNewWorkspaceName] = useState("");

  const handleCopyLink = (url, id) => {
    navigator.clipboard?.writeText(url);
    setCopiedFileId(id);
    setTimeout(() => setCopiedFileId(null), 2000);
  };

  const handleCreateWorkspace = (e) => {
    e.preventDefault();
    if (!newWorkspaceName.trim()) return;
    createProject(newWorkspaceName.trim());
    setNewWorkspaceName("");
    setShowNewWorkspace(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to permanently delete this file from storage?")) {
      setDeletingId(id);
      try {
        await deleteFile(id);
      } finally {
        setDeletingId(null);
      }
    }
  };

  // Filtered files calculation
  const filteredFiles = useMemo(() => {
    return (files || []).filter((f) => {
      const matchesSearch = f.originalName
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

      if (selectedFilter === "images") {
        return matchesSearch && f.mimeType?.startsWith("image");
      }
      if (selectedFilter === "documents") {
        return (
          matchesSearch &&
          (f.mimeType?.includes("pdf") ||
            f.mimeType?.includes("word") ||
            f.mimeType?.includes("document") ||
            f.mimeType?.includes("text"))
        );
      }
      return matchesSearch;
    });
  }, [files, searchQuery, selectedFilter]);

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
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white text-zinc-950 shadow-xs"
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
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-zinc-600 hover:text-zinc-900 transition-colors"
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

      {/* 2. FILES SECTION HEADER & UPLOAD ACTION */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-zinc-950 font-heading">
              Files & Assets
            </h1>
            <p className="text-xs sm:text-sm text-zinc-500 mt-1">
              Browse, preview, and copy live public CDN URLs stored in Cloudflare R2.
            </p>
          </div>

          {/* Upload Button */}
          <label className="group bg-zinc-950 hover:bg-zinc-800 disabled:opacity-60 text-white rounded-full px-5 py-2.5 text-xs font-semibold cursor-pointer transition-all shadow-xs inline-flex items-center gap-2 shrink-0">
            <UploadCloud className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
            <span>{isUploading ? "Uploading to R2..." : "Upload New File"}</span>
            <input
              type="file"
              onChange={(e) => uploadFile(e.target.files?.[0])}
              disabled={isUploading}
              className="hidden"
            />
          </label>
        </div>

        {/* Upload Notification Message */}
        {uploadMessage && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>{uploadMessage}</span>
            </div>
          </div>
        )}

        {/* Search & Filter Toolbar */}
        {files?.length > 0 && (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-zinc-50/70 border border-zinc-200/80 rounded-2xl p-3">
            {/* Search Box */}
            <div className="relative flex-1 max-w-sm">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search files by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-zinc-200 rounded-xl pl-8.5 pr-3 py-1.5 text-xs text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-2xs"
              />
            </div>

            {/* Quick Filters */}
            <div className="flex items-center gap-1.5 overflow-x-auto">
              {[
                { id: "all", label: `All (${files.length})` },
                { id: "images", label: "Images" },
                { id: "documents", label: "Documents" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedFilter(tab.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    selectedFilter === tab.id
                      ? "bg-zinc-950 text-white font-semibold shadow-2xs"
                      : "bg-white border border-zinc-200/80 text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Files Table / Empty State */}
        {files?.length === 0 ? (
          <div className="bg-white border border-dashed border-zinc-200 rounded-3xl p-12 sm:p-16 text-center">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center mx-auto mb-4 text-indigo-600">
              <HardDrive className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-zinc-950 mb-1">
              No files in this workspace
            </h3>
            <p className="text-xs text-zinc-500 mb-6 max-w-sm mx-auto leading-relaxed">
              Upload your first asset directly using the button below or make an upload request with your API key.
            </p>
            <label className="bg-zinc-950 hover:bg-zinc-800 text-white rounded-full px-5 py-2.5 text-xs font-semibold cursor-pointer inline-flex items-center gap-2 shadow-xs transition-all">
              <UploadCloud className="w-3.5 h-3.5" />
              <span>Upload file now</span>
              <input
                type="file"
                onChange={(e) => uploadFile(e.target.files?.[0])}
                className="hidden"
              />
            </label>
          </div>
        ) : filteredFiles.length === 0 ? (
          <div className="bg-white border border-zinc-200 rounded-2xl p-10 text-center text-xs text-zinc-500">
            No files match your search criteria.
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-zinc-200/90 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-zinc-50/80 border-b border-zinc-200 text-[11px] font-bold text-zinc-500 uppercase tracking-wider">
                    <th className="py-3 px-5">File</th>
                    <th className="py-3 px-4">Format</th>
                    <th className="py-3 px-4">Size</th>
                    <th className="py-3 px-4">Uploaded</th>
                    <th className="py-3 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {filteredFiles.map((f) => {
                    const meta = getFileMeta(f.mimeType, f.originalName);
                    const Icon = meta.icon;

                    return (
                      <tr
                        key={f.id}
                        className="hover:bg-zinc-50/70 transition-colors group"
                      >
                        {/* Name & Thumbnail */}
                        <td className="py-3.5 px-5">
                          <div className="flex items-center gap-3 max-w-xs sm:max-w-md">
                            <div className="w-9 h-9 rounded-xl bg-zinc-100 border border-zinc-200/80 flex items-center justify-center shrink-0 overflow-hidden">
                              {meta.isImage ? (
                                <img
                                  src={f.url}
                                  alt={f.originalName}
                                  className="w-full h-full object-cover"
                                  onError={(e) => {
                                    e.target.style.display = "none";
                                  }}
                                />
                              ) : (
                                <Icon className="w-4 h-4 text-zinc-600" />
                              )}
                            </div>

                            <div className="truncate">
                              <div className="font-semibold text-zinc-900 truncate">
                                {f.originalName}
                              </div>
                              <div className="font-mono text-[10px] text-zinc-400 truncate">
                                {f.name}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Format Badge */}
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span
                            className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-bold border font-mono ${meta.color}`}
                          >
                            {meta.type}
                          </span>
                        </td>

                        {/* Size */}
                        <td className="py-3.5 px-4 text-zinc-600 font-medium whitespace-nowrap">
                          {formatBytes(f.size)}
                        </td>

                        {/* Date */}
                        <td className="py-3.5 px-4 text-zinc-400 whitespace-nowrap">
                          {new Date(f.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </td>

                        {/* Actions */}
                        <td className="py-3.5 px-5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            {/* Copy Link */}
                            <button
                              onClick={() => handleCopyLink(f.url, f.id)}
                              className="inline-flex items-center gap-1 bg-white hover:bg-zinc-100 text-zinc-800 border border-zinc-300 rounded-lg px-2.5 py-1 text-xs font-semibold cursor-pointer transition-colors shadow-2xs"
                              title="Copy public CDN URL"
                            >
                              {copiedFileId === f.id ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                  <span className="text-emerald-700">Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5 text-zinc-500" />
                                  <span>Copy Link</span>
                                </>
                              )}
                            </button>

                            {/* Preview */}
                            <a
                              href={f.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 bg-white hover:bg-zinc-100 text-zinc-800 border border-zinc-300 rounded-lg px-2.5 py-1 text-xs font-semibold cursor-pointer transition-colors shadow-2xs"
                              title="Open in new tab"
                            >
                              <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
                              <span>Preview</span>
                            </a>

                            {/* Delete */}
                            <button
                              onClick={() => handleDelete(f.id)}
                              disabled={deletingId === f.id}
                              className="text-zinc-400 hover:text-rose-600 hover:bg-rose-50 p-1.5 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                              title="Delete file"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
