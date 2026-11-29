import React, { useState, useMemo, useRef } from "react";
import {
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
  SlidersHorizontal,
  Cloud,
  Link2,
} from "lucide-react";
import { useCloud } from "../context/CloudContext.jsx";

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
      type: ext || "DOC",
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

  if (
    mime.includes("zip") ||
    mime.includes("tar") ||
    mime.includes("compressed")
  ) {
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

function formatBytes(bytes) {
  if (!bytes || bytes === 0) return "0 B";

  const units = ["B", "KB", "MB", "GB", "TB"];
  const index = Math.floor(Math.log(bytes) / Math.log(1024));

  return `${parseFloat((bytes / Math.pow(1024, index)).toFixed(2))} ${units[index]}`;
}

function formatDate(value) {
  if (!value) return "—";

  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function FilesPage() {
  const {
    projects,
    selectedProjectId,
    files,
    isUploading,
    uploadMessage,
    uploadFile,
    deleteFile,
  } = useCloud();

  const fileInputRef = useRef(null);

  const [copiedFileId, setCopiedFileId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [deletingId, setDeletingId] = useState(null);
  const [isDragActive, setIsDragActive] = useState(false);

  const activeProject = projects?.find(
    (project) => project.id === selectedProjectId
  );

  const totalSize = useMemo(
    () => (files || []).reduce((total, file) => total + (file.size || 0), 0),
    [files]
  );

  const filteredFiles = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    return (files || []).filter((file) => {
      const matchesSearch = file.originalName
        ?.toLowerCase()
        .includes(query);

      const mime = file.mimeType?.toLowerCase() || "";

      if (selectedFilter === "images") {
        return matchesSearch && mime.startsWith("image");
      }

      if (selectedFilter === "documents") {
        return (
          matchesSearch &&
          (mime.includes("pdf") ||
            mime.includes("word") ||
            mime.includes("document") ||
            mime.includes("text"))
        );
      }

      if (selectedFilter === "media") {
        return matchesSearch && (mime.includes("video") || mime.includes("audio"));
      }

      return matchesSearch;
    });
  }, [files, searchQuery, selectedFilter]);

  const handleCopyLink = (url, id) => {
    navigator.clipboard?.writeText(url);
    setCopiedFileId(id);
    setTimeout(() => setCopiedFileId(null), 2000);
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this file from storage?"
    );

    if (!confirmed) return;

    setDeletingId(id);

    try {
      await deleteFile(id);
    } finally {
      setDeletingId(null);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (file) uploadFile(file);
    event.target.value = "";
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragActive(false);
    const file = event.dataTransfer.files?.[0];
    if (file) uploadFile(file);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragActive(true);
  };

  const handleDragLeave = () => setIsDragActive(false);

  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-6 py-8 sm:py-10 flex-1 space-y-7">
      {/* Page heading */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 font-heading">
            Files & assets
          </h1>

          <p className="text-sm text-zinc-500 mt-1.5 max-w-xl">
            Browse, preview, copy, and manage public CDN URLs for files stored
            in{" "}
            <span className="font-semibold text-zinc-800">
              {activeProject?.name || "this workspace"}
            </span>
            .
          </p>
        </div>

        <label className="group bg-zinc-950 hover:bg-zinc-800 disabled:opacity-60 text-white rounded-full pl-5 pr-4 py-3 text-sm font-semibold cursor-pointer transition-all shadow-lg shadow-zinc-950/10 inline-flex items-center gap-2 shrink-0">
          <UploadCloud className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
          <span>
            {isUploading ? "Uploading to R2..." : "Upload new file"}
          </span>

          <input
            ref={fileInputRef}
            type="file"
            onChange={handleFileChange}
            disabled={isUploading}
            className="hidden"
          />
        </label>
      </div>

      {/* Upload notification */}
      {uploadMessage && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-medium flex items-start gap-2">
          <span>✓</span>
          <span>{uploadMessage}</span>
        </div>
      )}

      {/* Storage summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SummaryCard
          icon={<HardDrive className="w-4 h-4 text-indigo-600" />}
          label="Stored assets"
          value={files?.length ?? 0}
          description="Files available in this workspace"
        />

        <SummaryCard
          icon={<Cloud className="w-4 h-4 text-emerald-600" />}
          label="Storage used"
          value={formatBytes(totalSize)}
          description="Total size of uploaded assets"
        />

        <SummaryCard
          icon={<Link2 className="w-4 h-4 text-amber-600" />}
          label="Public CDN links"
          value={files?.length ?? 0}
          description="Permanent URLs ready to use"
        />
      </div>

      {/* Upload dropzone */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`relative overflow-hidden rounded-3xl border-2 border-dashed p-6 sm:p-8 transition-all ${
          isDragActive
            ? "border-indigo-400 bg-indigo-50/70"
            : "border-zinc-200 bg-zinc-50/60 hover:border-zinc-300"
        }`}
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white border border-zinc-200 flex items-center justify-center shrink-0">
              <Cloud
                className={`w-5 h-5 ${
                  isDragActive ? "text-indigo-600" : "text-zinc-500"
                }`}
              />
            </div>

            <div>
              <h3 className="text-base font-semibold text-zinc-950">
                {isDragActive
                  ? "Drop your file to upload"
                  : "Drag & drop a file to upload"}
              </h3>

              <p className="text-xs text-zinc-500 mt-1">
                Upload images, documents, audio, video, archives, and other
                supported assets.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleUploadClick}
            disabled={isUploading}
            className="bg-zinc-950 hover:bg-zinc-800 disabled:opacity-60 text-white rounded-full px-5 py-2.5 text-sm font-semibold cursor-pointer transition-all shadow-lg shadow-zinc-950/10 shrink-0"
          >
            {isUploading ? "Uploading..." : "Choose file"}
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileChange}
          disabled={isUploading}
          className="hidden"
        />
      </div>

      {/* Search and filters */}
      {files?.length > 0 && (
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 bg-white border border-zinc-200 rounded-2xl p-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />

            <input
              type="text"
              placeholder="Search files by name..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="w-full bg-zinc-50 border border-zinc-200 rounded-xl pl-9 pr-3 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-colors"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            <SlidersHorizontal className="w-3.5 h-3.5 text-zinc-400 shrink-0 mr-1" />

            {[
              { id: "all", label: `All (${files.length})` },
              { id: "images", label: "Images" },
              { id: "documents", label: "Documents" },
              { id: "media", label: "Media" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  selectedFilter === tab.id
                    ? "bg-zinc-950 text-white font-semibold"
                    : "bg-zinc-50 border border-zinc-200 text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Empty states */}
      {files?.length === 0 ? (
        <div className="bg-white border border-dashed border-zinc-300 rounded-3xl p-12 sm:p-16 text-center">
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center mx-auto mb-5 text-indigo-600">
            <HardDrive className="w-6 h-6" />
          </div>

          <h3 className="text-lg font-bold text-zinc-950 mb-2">
            No files in this workspace
          </h3>

          <p className="text-sm text-zinc-500 mb-7 max-w-md mx-auto leading-relaxed">
            Upload your first asset directly, drag and drop a file above, or
            make an upload request using one of your API keys.
          </p>

          <button
            type="button"
            onClick={handleUploadClick}
            className="bg-zinc-950 hover:bg-zinc-800 text-white rounded-full px-5 py-3 text-sm font-semibold cursor-pointer inline-flex items-center gap-2 shadow-lg shadow-zinc-950/10 transition-all"
          >
            <UploadCloud className="w-4 h-4" />
            Upload file now
          </button>
        </div>
      ) : filteredFiles.length === 0 ? (
        <div className="bg-white border border-zinc-200 rounded-3xl p-12 text-center">
          <div className="w-12 h-12 rounded-2xl bg-zinc-50 border border-zinc-200 flex items-center justify-center mx-auto mb-4 text-zinc-400">
            <Search className="w-5 h-5" />
          </div>

          <h3 className="text-base font-semibold text-zinc-950 mb-1">
            No matching files
          </h3>

          <p className="text-sm text-zinc-500">
            Try a different search term or switch to another filter.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-zinc-200 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-zinc-50/80 border-b border-zinc-200 text-[11px] font-bold text-zinc-500 uppercase tracking-wider">
                  <th className="py-3.5 px-5">File</th>
                  <th className="py-3.5 px-4">Format</th>
                  <th className="py-3.5 px-4">Size</th>
                  <th className="py-3.5 px-4">Uploaded</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-zinc-100">
                {filteredFiles.map((file) => {
                  const meta = getFileMeta(file.mimeType, file.originalName);
                  const Icon = meta.icon;

                  return (
                    <tr
                      key={file.id}
                      className="hover:bg-zinc-50/70 transition-colors group"
                    >
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3 max-w-xs sm:max-w-md">
                          <div className="w-10 h-10 rounded-xl bg-zinc-100 border border-zinc-200 flex items-center justify-center shrink-0 overflow-hidden">
                            {meta.isImage ? (
                              <img
                                src={file.url}
                                alt={file.originalName}
                                className="w-full h-full object-cover"
                                onError={(event) => {
                                  event.target.style.display = "none";
                                }}
                              />
                            ) : (
                              <Icon className="w-4 h-4 text-zinc-600" />
                            )}
                          </div>

                          <div className="min-w-0">
                            <div className="font-semibold text-zinc-900 truncate">
                              {file.originalName}
                            </div>

                            <div className="font-mono text-[10px] text-zinc-400 truncate">
                              {file.name}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-4 whitespace-nowrap">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-bold border font-mono ${meta.color}`}
                        >
                          {meta.type}
                        </span>
                      </td>

                      <td className="py-4 px-4 text-zinc-600 font-medium whitespace-nowrap">
                        {formatBytes(file.size)}
                      </td>

                      <td className="py-4 px-4 text-zinc-500 whitespace-nowrap">
                        {formatDate(file.createdAt)}
                      </td>

                      <td className="py-4 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            onClick={() => handleCopyLink(file.url, file.id)}
                            className="inline-flex items-center gap-1 bg-white hover:bg-zinc-100 text-zinc-800 border border-zinc-300 rounded-lg px-2.5 py-1.5 text-xs font-semibold cursor-pointer transition-colors"
                            title="Copy public CDN URL"
                          >
                            {copiedFileId === file.id ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                                <span className="text-emerald-700">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5 text-zinc-500" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>

                          <a
                            href={file.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 bg-white hover:bg-zinc-100 text-zinc-800 border border-zinc-300 rounded-lg px-2.5 py-1.5 text-xs font-semibold cursor-pointer transition-colors"
                            title="Open in new tab"
                          >
                            <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
                            <span>Open</span>
                          </a>

                          <button
                            onClick={() => handleDelete(file.id)}
                            disabled={deletingId === file.id}
                            className="text-zinc-400 hover:text-rose-600 hover:bg-rose-50 p-2 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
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

          <div className="border-t border-zinc-100 bg-zinc-50/60 px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
            <span>
              Showing{" "}
              <span className="font-semibold text-zinc-800">
                {filteredFiles.length}
              </span>{" "}
              of {files.length} files
            </span>

            <span className="font-medium text-zinc-600">
              Total size: {formatBytes(totalSize)}
            </span>
          </div>
        </div>
      )}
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

      <div className="text-2xl font-bold tracking-tight text-zinc-950">
        {value}
      </div>

      <p className="text-xs text-zinc-500 mt-1">{description}</p>
    </div>
  );
}
