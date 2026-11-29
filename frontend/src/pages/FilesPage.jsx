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
  LayoutList,
  LayoutGrid,
  Eye,
  Download,
  Code2,
  X,
  Sparkles,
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
      badgeColor: "bg-emerald-500",
      isImage: true,
    };
  }

  if (mime.includes("pdf")) {
    return {
      type: "PDF",
      icon: FileText,
      color: "bg-rose-50 text-rose-700 border-rose-200",
      badgeColor: "bg-rose-500",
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
      badgeColor: "bg-blue-500",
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
      badgeColor: "bg-emerald-600",
      isImage: false,
    };
  }

  if (mime.includes("video")) {
    return {
      type: ext || "VIDEO",
      icon: Film,
      color: "bg-purple-50 text-purple-700 border-purple-200",
      badgeColor: "bg-purple-500",
      isImage: false,
    };
  }

  if (mime.includes("audio")) {
    return {
      type: ext || "AUDIO",
      icon: Music,
      color: "bg-amber-50 text-amber-700 border-amber-200",
      badgeColor: "bg-amber-500",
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
      badgeColor: "bg-zinc-500",
      isImage: false,
    };
  }

  return {
    type: ext || "FILE",
    icon: File,
    color: "bg-zinc-100 text-zinc-700 border-zinc-200",
    badgeColor: "bg-zinc-400",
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
    isLoading,
  } = useCloud();

  const fileInputRef = useRef(null);

  const [copiedFileId, setCopiedFileId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [deletingId, setDeletingId] = useState(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const [viewMode, setViewMode] = useState("list"); // 'list' or 'grid'
  const [previewFile, setPreviewFile] = useState(null);
  const [activeSnippetTab, setActiveSnippetTab] = useState("cdn"); // 'cdn', 'html', 'md', 'curl'

  const activeProject = projects?.find(
    (project) => project.id === selectedProjectId
  );

  const totalSize = useMemo(
    () => (files || []).reduce((total, file) => total + (file.size || 0), 0),
    [files]
  );

  // Category counts
  const counts = useMemo(() => {
    let images = 0;
    let docs = 0;
    let media = 0;
    (files || []).forEach((f) => {
      const mime = f.mimeType?.toLowerCase() || "";
      if (mime.startsWith("image")) images++;
      else if (
        mime.includes("pdf") ||
        mime.includes("word") ||
        mime.includes("document") ||
        mime.includes("text")
      )
        docs++;
      else if (mime.includes("video") || mime.includes("audio")) media++;
    });
    return { all: files?.length || 0, images, docs, media };
  }, [files]);

  const filteredFiles = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    return (files || []).filter((file) => {
      const matchesSearch = file.originalName?.toLowerCase().includes(query);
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
      if (previewFile?.id === id) {
        setPreviewFile(null);
      }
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

  const handleDragLeave = (event) => {
    // Only deactivate if leaving outer container
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsDragActive(false);
    }
  };

  return (
    <section
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className="relative w-full max-w-6xl mx-auto px-4 sm:px-8 py-6 sm:py-10 flex-1 space-y-6 mb-30 min-w-0"
    >
      {/* Full-section Drag & Drop Active Overlay */}
      {isDragActive && (
        <div className="absolute inset-0 z-40 bg-purple/10 backdrop-blur-xs border-2 border-dashed border-purple rounded-2xl m-4 flex flex-col items-center justify-center p-6 text-center pointer-events-none animate-in fade-in duration-200">
          <div className="w-16 h-16 rounded-full bg-white shadow-xl flex items-center justify-center text-purple mb-4">
            <UploadCloud className="w-8 h-8 animate-bounce" />
          </div>
          <h3 className="text-xl font-bold text-ink font-heading">
            Drop your file to upload
          </h3>
          <p className="text-sm text-ink/70 mt-1 max-w-sm">
            Instant global upload to Cloudflare R2 storage in{" "}
            <span className="font-semibold text-purple">
              {activeProject?.name || "current workspace"}
            </span>
          </p>
        </div>
      )}

      {/* 1. TOP HEADER & PRIMARY ACTION */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-1">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink font-heading">
              Files & Assets
            </h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-lavender text-purple border border-purple/20">
              {files?.length || 0} {files?.length === 1 ? "asset" : "assets"}
            </span>
          </div>
          <p className="text-sm text-muted mt-1">
            Global CDN storage for{" "}
            <span className="font-semibold text-ink">
              {activeProject?.name || "this workspace"}
            </span>
            . Permanent URLs ready for production.
          </p>
        </div>

        {/* Primary Upload CTA */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <label className="w-full sm:w-auto justify-center group bg-ink hover:bg-mint hover:text-ink text-white rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold cursor-pointer transition-all duration-200 shadow-md hover:shadow-mint/20 inline-flex items-center gap-2 shrink-0">
            <UploadCloud className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
            <span>
              {isUploading ? "Uploading to R2..." : "Upload File"}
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
      </div>

      {/* Upload Toast Notification */}
      {uploadMessage && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-medium flex items-center justify-between gap-2 shadow-xs">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold">
              ✓
            </span>
            <span>{uploadMessage}</span>
          </div>
        </div>
      )}

      {/* 2. REFINED COMPACT METRICS BAR */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {/* Metric 1: Files Count */}
        <div className="bg-white border border-ink/10 rounded-xl p-4 flex items-center justify-between shadow-2xs hover:border-ink/20 transition-all">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-muted uppercase tracking-wider">
              Stored Assets
            </span>
            <div className="text-xl font-bold tracking-tight text-ink">
              {files?.length ?? 0}
            </div>
            <div className="text-[11px] text-muted">
              {counts.images} images • {counts.docs} docs • {counts.media} media
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple/10 border border-purple/20 flex items-center justify-center text-purple">
            <HardDrive className="w-5 h-5" />
          </div>
        </div>

        {/* Metric 2: Storage Consumed */}
        <div className="bg-white border border-ink/10 rounded-xl p-4 flex items-center justify-between shadow-2xs hover:border-ink/20 transition-all">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-muted uppercase tracking-wider">
              Storage Consumed
            </span>
            <div className="text-xl font-bold tracking-tight text-ink">
              {formatBytes(totalSize)}
            </div>
            <div className="text-[11px] text-emerald-700 flex items-center gap-1 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              10 GB Free Tier (Unlimited R2)
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
            <Cloud className="w-5 h-5" />
          </div>
        </div>

        {/* Metric 3: Edge CDN Delivery */}
        <div className="bg-white border border-ink/10 rounded-xl p-4 flex items-center justify-between shadow-2xs hover:border-ink/20 transition-all">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-muted uppercase tracking-wider">
              Edge CDN Status
            </span>
            <div className="text-xl font-bold tracking-tight text-ink flex items-center gap-2">
              <span>Live & Cached</span>
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-mint opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-mint"></span>
              </span>
            </div>
            <div className="text-[11px] text-muted font-mono truncate max-w-[200px]">
              Cloudflare Anycast CDN
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
            <Link2 className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* 3. COMPACT DROP STRIP (low vertical profile) */}
      <div
        onClick={handleUploadClick}
        className="group relative cursor-pointer overflow-hidden rounded-xl border border-dashed border-ink/15 hover:border-purple bg-white hover:bg-lavender/30 px-5 py-3.5 transition-all shadow-2xs flex items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-lavender flex items-center justify-center text-purple group-hover:scale-105 transition-transform shrink-0">
            <UploadCloud className="w-4 h-4" />
          </div>
          <div className="text-xs text-muted">
            <span className="font-semibold text-ink group-hover:text-purple transition-colors">
              Drag & drop files
            </span>{" "}
            here to upload instantly, or click to browse from device.
          </div>
        </div>

        <span className="text-xs font-semibold text-purple bg-purple/10 hover:bg-purple/15 border border-purple/20 px-3 py-1 rounded-full shrink-0 transition-colors hidden sm:inline-block">
          Browse Files
        </span>
      </div>

      {/* 4. UNIFIED TOOLBAR: SEARCH, FILTERS & VIEW MODE */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-white border border-ink/10 rounded-xl p-2.5 shadow-2xs">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search assets by filename..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-paper border border-ink/10 rounded-xl pl-9 pr-8 py-2 text-xs font-medium text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-purple focus:bg-white transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-ink p-0.5 rounded-full"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Filter Pills & View Mode */}
        <div className="flex items-center justify-between md:justify-end gap-2 min-w-0">
          {/* Category Pills */}
          <div className="flex items-center gap-1 overflow-x-auto min-w-0 py-0.5">
            {[
              { id: "all", label: `All (${counts.all})` },
              { id: "images", label: `Images (${counts.images})` },
              { id: "documents", label: `Docs (${counts.docs})` },
              { id: "media", label: `Media (${counts.media})` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedFilter(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 ${selectedFilter === tab.id
                  ? "bg-ink text-white font-semibold shadow-2xs"
                  : "bg-paper hover:bg-zinc-100 text-muted hover:text-ink border border-ink/5"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-0.5 border-l border-ink/10 pl-2 shrink-0 bg-white">
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${viewMode === "list"
                ? "bg-lavender text-purple"
                : "text-muted hover:text-ink"
                }`}
              title="Table view"
            >
              <LayoutList className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${viewMode === "grid"
                ? "bg-lavender text-purple"
                : "text-muted hover:text-ink"
                }`}
              title="Grid view"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 5. MAIN CONTENT: TABLE OR GRID VIEW */}
      {isLoading ? (
        <div className="bg-white border border-ink/10 rounded-2xl p-16 min-h-[300px] flex flex-col items-center justify-center space-y-3 shadow-2xs">
          <div className="w-8 h-8 rounded-full border-2 border-purple/20 border-t-purple animate-spin" />
          <p className="text-xl font-semibold text-muted font-heading tracking-wide">
            Loading workspace assets...
          </p>
        </div>
      ) : files?.length === 0 ? (
        <div className="bg-white border border-dashed border-ink/15 rounded-2xl p-12 sm:p-16 text-center shadow-2xs">
          <div className="w-14 h-14 rounded-xl bg-lavender flex items-center justify-center mx-auto mb-4 text-purple">
            <HardDrive className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-ink mb-1 font-heading">
            No files in this workspace
          </h3>
          <p className="text-xs sm:text-sm text-muted mb-6 max-w-md mx-auto leading-relaxed">
            Upload your first file, drag and drop into the browser, or make an
            upload request via your API key.
          </p>
          <button
            type="button"
            onClick={handleUploadClick}
            className="bg-ink hover:bg-mint hover:text-ink text-white rounded-full px-5 py-2.5 text-xs font-semibold cursor-pointer inline-flex items-center gap-2 shadow-md transition-all duration-200"
          >
            <UploadCloud className="w-4 h-4" />
            Upload File Now
          </button>
        </div>
      ) : filteredFiles.length === 0 ? (
        <div className="bg-white border border-ink/10 rounded-2xl p-12 text-center shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-paper flex items-center justify-center mx-auto mb-3 text-muted">
            <Search className="w-5 h-5" />
          </div>
          <h3 className="text-base font-semibold text-ink mb-1">
            No matching files found
          </h3>
          <p className="text-xs text-muted">
            No files match "{searchQuery}" in this category filter.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedFilter("all");
            }}
            className="mt-3 text-xs font-semibold text-purple hover:underline"
          >
            Clear filters
          </button>
        </div>
      ) : viewMode === "list" ? (
        <>
          {/* MOBILE LIST CARDS (Visible on mobile < md) */}
          <div className="md:hidden divide-y divide-ink/5 bg-white rounded-2xl border border-ink/10 overflow-hidden shadow-2xs">
            {filteredFiles.map((file) => {
              const meta = getFileMeta(file.mimeType, file.originalName);
              const Icon = meta.icon;

              return (
                <div
                  key={file.id}
                  onClick={() => setPreviewFile(file)}
                  className="p-3.5 hover:bg-paper/70 transition-colors flex flex-col gap-2.5 active:bg-paper cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    {/* Thumbnail / Icon */}
                    <div className="w-11 h-11 rounded-xl bg-paper border border-ink/10 flex items-center justify-center shrink-0 overflow-hidden">
                      {meta.isImage ? (
                        <img
                          src={file.url}
                          alt={file.originalName}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.style.display = "none";
                          }}
                        />
                      ) : (
                        <Icon className="w-5 h-5 text-muted" />
                      )}
                    </div>

                    {/* File Metadata */}
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm text-ink truncate">
                        {file.originalName}
                      </div>
                      <div className="flex items-center gap-1.5 mt-1 text-xs text-muted flex-wrap">
                        <span
                          className={`inline-block px-1.5 py-0.2 rounded font-mono text-xs font-bold border ${meta.color}`}
                        >
                          {meta.type}
                        </span>
                        <span>•</span>
                        <span>{formatBytes(file.size)}</span>
                        <span>•</span>
                        <span>{formatDate(file.createdAt)}</span>
                      </div>
                    </div>

                    {/* Quick Delete */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(file.id);
                      }}
                      disabled={deletingId === file.id}
                      className="p-2 text-muted hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer disabled:opacity-50 shrink-0"
                      title="Delete file"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Actions Strip */}
                  <div
                    className="flex items-center justify-between gap-2 pt-1 border-t border-ink/5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => handleCopyLink(file.url, file.id)}
                      className="flex-1 flex items-center justify-center gap-1.5 bg-paper hover:bg-lavender/50 text-ink border border-ink/10 rounded-lg py-1.5 px-2.5 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {copiedFileId === file.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700">Copied CDN URL</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-muted" />
                          <span>Copy CDN Link</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => setPreviewFile(file)}
                      className="flex items-center justify-center gap-1 bg-paper hover:bg-lavender/50 text-ink border border-ink/10 rounded-lg py-1.5 px-3 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-muted" />
                      <span>Details</span>
                    </button>

                    <a
                      href={file.url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 text-muted hover:text-ink hover:bg-paper rounded-lg transition-colors cursor-pointer"
                      title="Open direct URL"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}

            {/* Mobile Footer */}
            <div className="border-t border-ink/5 bg-paper/60 px-4 py-3 flex items-center justify-between text-xs text-muted">
              <span>
                Showing <span className="font-semibold text-ink">{filteredFiles.length}</span> of {files?.length || 0}
              </span>
              <span className="font-medium text-ink/80">
                Total: {formatBytes(totalSize)}
              </span>
            </div>
          </div>

          {/* DESKTOP TABLE VIEW */}
          <div className="hidden md:block bg-white rounded-2xl border border-ink/10 overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm min-w-[640px]">
                <thead>
                  <tr className="bg-paper border-b border-ink/10 text-[11px] font-bold text-muted uppercase tracking-wider">
                    <th className="py-3 px-5">File</th>
                    <th className="py-3 px-4">Format</th>
                    <th className="py-3 px-4">Size</th>
                    <th className="py-3 px-4">Uploaded</th>
                    <th className="py-3 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/5">
                  {filteredFiles.map((file) => {
                    const meta = getFileMeta(file.mimeType, file.originalName);
                    const Icon = meta.icon;

                    return (
                      <tr
                        key={file.id}
                        className="hover:bg-paper/70 transition-colors group cursor-pointer"
                        onClick={() => setPreviewFile(file)}
                      >
                        {/* File Info */}
                        <td className="py-3.5 px-5">
                          <div className="flex items-center gap-3 max-w-xs sm:max-w-md">
                            <div className="w-10 h-10 rounded-xl bg-paper border border-ink/10 flex items-center justify-center shrink-0 overflow-hidden">
                              {meta.isImage ? (
                                <img
                                  src={file.url}
                                  alt={file.originalName}
                                  className="w-full h-full object-cover transition-transform group-hover:scale-105"
                                  onError={(e) => {
                                    e.target.style.display = "none";
                                  }}
                                />
                              ) : (
                                <Icon className="w-4.5 h-4.5 text-muted" />
                              )}
                            </div>

                            <div className="min-w-0">
                              <div className="font-semibold text-xs sm:text-sm text-ink truncate group-hover:text-purple transition-colors">
                                {file.originalName}
                              </div>
                              {/* <div className="font-mono text-[10px] text-muted truncate">
                                {file.url}
                              </div> */}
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
                        <td className="py-3.5 px-4 text-xs font-medium text-ink/80 whitespace-nowrap">
                          {formatBytes(file.size)}
                        </td>

                        {/* Upload Date */}
                        <td className="py-3.5 px-4 text-xs text-muted whitespace-nowrap">
                          {formatDate(file.createdAt)}
                        </td>

                        {/* Actions */}
                        <td
                          className="py-3.5 px-5 text-right whitespace-nowrap"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="inline-flex items-center gap-1.5">
                            {/* Copy Link Button */}
                            <button
                              onClick={() => handleCopyLink(file.url, file.id)}
                              className="inline-flex items-center gap-1 bg-white hover:bg-paper text-ink border border-ink/15 rounded-lg px-2.5 py-1 text-xs font-semibold cursor-pointer transition-colors shadow-2xs"
                              title="Copy public CDN URL"
                            >
                              {copiedFileId === file.id ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                  <span className="text-emerald-700">Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5 text-muted" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>

                            {/* Quick Preview Button */}
                            <button
                              onClick={() => setPreviewFile(file)}
                              className="inline-flex items-center gap-1 bg-white hover:bg-paper text-ink border border-ink/15 rounded-lg px-2.5 py-1 text-xs font-semibold cursor-pointer transition-colors shadow-2xs"
                              title="Preview details and code snippets"
                            >
                              <Eye className="w-3.5 h-3.5 text-muted" />
                              <span>Preview</span>
                            </button>

                            {/* Open in new tab */}
                            <a
                              href={file.url}
                              target="_blank"
                              rel="noreferrer"
                              className="p-1.5 text-muted hover:text-ink hover:bg-paper rounded-lg transition-colors cursor-pointer"
                              title="Open direct URL in new tab"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>

                            {/* Delete */}
                            <button
                              onClick={() => handleDelete(file.id)}
                              disabled={deletingId === file.id}
                              className="p-1.5 text-muted hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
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

            {/* Table Footer */}
            <div className="border-t border-ink/5 bg-paper/60 px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
              <span>
                Showing{" "}
                <span className="font-semibold text-ink">
                  {filteredFiles.length}
                </span>{" "}
                of {files.length} assets
              </span>
              <span className="font-medium text-ink/80">
                Total Workspace Size: {formatBytes(totalSize)}
              </span>
            </div>
          </div>
        </>
      ) : (
        /* GRID VIEW */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredFiles.map((file) => {
            const meta = getFileMeta(file.mimeType, file.originalName);
            const Icon = meta.icon;

            return (
              <div
                key={file.id}
                onClick={() => setPreviewFile(file)}
                className="group bg-white border border-ink/10 hover:border-purple rounded-xl overflow-hidden shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
              >
                {/* Media Preview Thumbnail */}
                <div className="relative aspect-4/3 bg-paper flex items-center justify-center overflow-hidden border-b border-ink/5">
                  {meta.isImage ? (
                    <img
                      src={file.url}
                      alt={file.originalName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-white border border-ink/10 flex items-center justify-center text-muted shadow-2xs">
                      <Icon className="w-6 h-6" />
                    </div>
                  )}

                  {/* Format Pill in top-left */}
                  <span
                    className={`absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md text-[10px] font-bold border font-mono shadow-2xs ${meta.color}`}
                  >
                    {meta.type}
                  </span>

                  {/* Quick Copy on Hover */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopyLink(file.url, file.id);
                    }}
                    className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 bg-white/95 hover:bg-white text-ink border border-ink/15 rounded-lg px-2 py-1 text-[11px] font-semibold transition-all shadow-md flex items-center gap-1"
                  >
                    {copiedFileId === file.id ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600" />
                        <span className="text-emerald-700">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy URL</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Details Footer */}
                <div className="p-3.5 space-y-2">
                  <div className="font-semibold text-xs text-ink truncate group-hover:text-purple transition-colors">
                    {file.originalName}
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-muted">
                    <span>{formatBytes(file.size)}</span>
                    <span>{formatDate(file.createdAt)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 6. ENHANCED INTERACTIVE FILE PREVIEW MODAL */}
      {previewFile && (
        <div
          className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto"
          onClick={() => setPreviewFile(null)}
        >
          <div
            className="bg-white border-t sm:border border-ink/15 rounded-t-3xl sm:rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden relative animate-in fade-in slide-in-from-bottom-6 sm:zoom-in-95 duration-200 max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Sheet Drag Indicator */}
            <div className="w-10 h-1 bg-zinc-300 rounded-full mx-auto mt-2.5 sm:hidden" />

            {/* Modal Header */}
            <div className="px-5 sm:px-6 py-3.5 border-b border-ink/10 flex items-center justify-between gap-3 bg-paper/60 shrink-0">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="w-9 h-9 rounded-xl bg-lavender flex items-center justify-center text-purple shrink-0 shadow-2xs">
                  <Eye className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm sm:text-base font-bold text-ink truncate font-heading" title={previewFile.originalName}>
                    {previewFile.originalName}
                  </h3>
                  <p className="text-[11px] text-muted font-mono">
                    {formatBytes(previewFile.size)} • {previewFile.mimeType}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPreviewFile(null)}
                className="w-8 h-8 rounded-full bg-white hover:bg-zinc-100 border border-ink/10 flex items-center justify-center text-muted hover:text-ink transition-colors cursor-pointer shrink-0 shadow-2xs"
                title="Close modal (Esc)"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-4 sm:p-6 space-y-4 overflow-y-auto">
              {/* Image Preview Box */}
              {previewFile.mimeType?.startsWith("image") ? (
                <div className="rounded-2xl border border-ink/10 bg-zinc-950/5 overflow-hidden flex flex-col items-center justify-center relative group">
                  <div className="p-2 sm:p-3 max-h-72 flex items-center justify-center w-full">
                    <img
                      src={previewFile.url}
                      alt={previewFile.originalName}
                      className="max-h-64 object-contain rounded-xl shadow-xs"
                    />
                  </div>
                  <a
                    href={previewFile.url}
                    target="_blank"
                    rel="noreferrer"
                    className="absolute bottom-2.5 right-2.5 bg-ink/80 hover:bg-ink text-white backdrop-blur-xs text-[11px] font-semibold px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-md transition-all opacity-90 hover:opacity-100"
                    title="Open full-resolution image"
                  >
                    <span>Full Res</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              ) : (
                <div className="rounded-2xl border border-ink/10 bg-paper p-7 flex flex-col items-center justify-center text-center">
                  <div className="w-14 h-14 rounded-2xl bg-white border border-ink/10 flex items-center justify-center text-purple mb-3 shadow-2xs">
                    <FileText className="w-7 h-7" />
                  </div>
                  <div className="font-semibold text-sm text-ink mb-1 truncate max-w-sm">
                    {previewFile.originalName}
                  </div>
                  <div className="text-xs text-muted">
                    Static asset ready for global edge delivery
                  </div>
                </div>
              )}

              {/* Ready-to-use Code Snippets */}
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-sm font-bold text-ink">
                    <Code2 className="w-4 h-4 text-purple" />
                    <span>Developer Integration Snippets</span>
                  </div>

                  {/* Snippet Tabs */}
                  <div className="flex items-center gap-0.5 bg-paper p-0.5 rounded-lg border border-ink/10 overflow-x-auto">
                    {[
                      { id: "cdn", label: "CDN URL" },
                      { id: "html", label: "HTML" },
                      { id: "md", label: "Markdown" },
                      { id: "curl", label: "cURL" },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveSnippetTab(tab.id)}
                        className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${activeSnippetTab === tab.id
                          ? "bg-white text-ink shadow-2xs font-bold"
                          : "text-muted hover:text-ink"
                          }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Snippet Display */}
                <div className="relative bg-[#111317] border border-ink/20 text-white rounded-xl p-3 font-mono text-xs flex items-center justify-between gap-3 overflow-hidden shadow-inner">
                  <span className="truncate text-zinc-300 font-mono select-all">
                    {activeSnippetTab === "cdn" && previewFile.url}
                    {activeSnippetTab === "html" &&
                      `<img src="${previewFile.url}" alt="${previewFile.originalName}" />`}
                    {activeSnippetTab === "md" &&
                      `![${previewFile.originalName}](${previewFile.url})`}
                    {activeSnippetTab === "curl" &&
                      `curl -O ${previewFile.url}`}
                  </span>

                  <button
                    onClick={() => {
                      let text = previewFile.url;
                      if (activeSnippetTab === "html")
                        text = `<img src="${previewFile.url}" alt="${previewFile.originalName}" />`;
                      if (activeSnippetTab === "md")
                        text = `![${previewFile.originalName}](${previewFile.url})`;
                      if (activeSnippetTab === "curl")
                        text = `curl -O ${previewFile.url}`;
                      handleCopyLink(text, "modal-snippet");
                    }}
                    className="bg-white/10 hover:bg-white/20 text-white rounded-lg px-2.5 py-1 text-[11px] font-semibold shrink-0 cursor-pointer flex items-center gap-1 transition-colors"
                  >
                    {copiedFileId === "modal-snippet" ? (
                      <>
                        <Check className="w-3 h-3 text-mint" />
                        <span className="text-mint font-bold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="p-4 sm:px-6 sm:py-3.5 border-t border-ink/10 bg-paper/60 shrink-0 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
              {/* Primary Actions: Open & Download */}
              <div className="flex items-center gap-2 order-1 sm:order-2">
                <a
                  href={previewFile.url}
                  download={previewFile.originalName}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 sm:flex-none bg-white hover:bg-zinc-100 text-ink border border-ink/15 rounded-full px-4 py-2 text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors shadow-2xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>

                <a
                  href={previewFile.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 sm:flex-none bg-ink hover:bg-mint hover:text-ink text-white rounded-full px-4.5 py-2 text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-all shadow-md"
                >
                  <span>Open CDN URL</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Danger Action: Delete Asset */}
              <button
                type="button"
                onClick={() => handleDelete(previewFile.id)}
                disabled={deletingId === previewFile.id}
                className="order-2 sm:order-1 inline-flex items-center justify-center sm:justify-start gap-1.5 text-rose-600 hover:text-rose-700 py-1.5 sm:py-0 text-xs font-semibold cursor-pointer disabled:opacity-50 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Asset</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
