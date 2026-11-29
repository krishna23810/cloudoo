import React, { useState, useMemo } from "react";
import { Link } from "react-router";
import {
  Key,
  Boxes,
  Activity,
  Copy,
  Check,
  Search,
  Code,
  Shield,
  FileUp,
} from "lucide-react";
import { useCloud } from "../context/CloudContext.jsx";

export default function IntegrationPage() {
  const { apiKeys } = useCloud();
  const activeKey = apiKeys?.[0]?.key || "pk_live_sample_key_9f8e7d6c";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (text, id) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const categories = [
    { id: "all", label: "All Endpoints", icon: Code },
    { id: "files", label: "Files & Storage", icon: FileUp },
    { id: "projects", label: "Workspaces", icon: Boxes },
    { id: "keys", label: "API Keys", icon: Key },
    { id: "analytics", label: "Analytics & Health", icon: Activity },
  ];

  const endpoints = [
    // 1. Single File Upload
    {
      id: "upload-file",
      category: "files",
      method: "POST",
      path: "/v1/files/upload",
      title: "Upload Single File",
      description:
        "Upload an image, document, audio, or video asset via multipart/form-data. Cloudoo streams it to Cloudflare R2 and returns an instant permanent public CDN URL.",
      auth: "x-api-key: pk_live_...",
      headers: [
        { name: "x-api-key", type: "string", required: true, description: "Your workspace live public API key" },
        { name: "Content-Type", type: "string", required: true, description: "multipart/form-data" },
      ],
      body: [
        { name: "file", type: "File (Binary)", required: true, description: "The binary file to store (max 50MB)" },
        { name: "folder", type: "string", required: false, description: "Optional folder/subpath e.g. 'avatars' or 'docs'" },
      ],
      responseStatus: "201 Created",
      responseBody: `{
  "message": "File uploaded successfully!",
  "file": {
    "id": "cm7b4x8y10000a89d12345678",
    "originalName": "hero-cover.png",
    "filename": "hero-cover-1732876543210-9281.png",
    "url": "https://pub-xxxxxx.r2.dev/hero-cover-1732876543210-9281.png",
    "size": 245890,
    "mimeType": "image/png",
    "projectId": "proj_prod_app",
    "createdAt": "2026-11-29T10:15:30.000Z"
  }
}`,
      curlExample: `curl -X POST "http://localhost:5000/v1/files/upload" \\
  -H "x-api-key: ${activeKey}" \\
  -F "file=@/path/to/hero-cover.png"`,
    },

    // 2. Batch Upload
    {
      id: "upload-multiple",
      category: "files",
      method: "POST",
      path: "/v1/files/upload-multiple",
      title: "Batch Upload Multiple Files",
      description:
        "Upload up to 10 files in parallel in a single HTTP request. Returns an array of uploaded file records and individual CDN URLs.",
      auth: "x-api-key: pk_live_...",
      headers: [
        { name: "x-api-key", type: "string", required: true, description: "Your workspace live public API key" },
        { name: "Content-Type", type: "string", required: true, description: "multipart/form-data" },
      ],
      body: [
        { name: "files", type: "File[] (Binary)", required: true, description: "Array of files (max 10 files per batch)" },
      ],
      responseStatus: "201 Created",
      responseBody: `{
  "message": "Batch upload completed!",
  "totalUploaded": 2,
  "files": [
    {
      "id": "cm7b4x8y1...",
      "originalName": "image-1.jpg",
      "url": "https://pub-xxxxxx.r2.dev/image-1.jpg",
      "size": 182400
    },
    {
      "id": "cm7b4x8y2...",
      "originalName": "image-2.jpg",
      "url": "https://pub-xxxxxx.r2.dev/image-2.jpg",
      "size": 310500
    }
  ]
}`,
      curlExample: `curl -X POST "http://localhost:5000/v1/files/upload-multiple" \\
  -H "x-api-key: ${activeKey}" \\
  -F "files=@photo1.jpg" \\
  -F "files=@photo2.jpg"`,
    },

    // 3. List Stored Files
    {
      id: "list-files",
      category: "files",
      method: "GET",
      path: "/api/files",
      title: "List Workspace Files",
      description:
        "Retrieve a paginated list of all stored assets in a workspace with sorting, searching, and MIME-type filtering.",
      auth: "Bearer <token> or x-api-key",
      queryParams: [
        { name: "projectId", type: "string", required: true, description: "Target workspace ID" },
        { name: "search", type: "string", required: false, description: "Filter by original filename" },
        { name: "limit", type: "number", required: false, description: "Default: 50. Max: 200" },
        { name: "page", type: "number", required: false, description: "Page number, starting at 1" },
      ],
      responseStatus: "200 OK",
      responseBody: `{
  "files": [
    {
      "id": "cm7b4x8y10000a89d12345678",
      "originalName": "avatar.png",
      "url": "https://pub-xxxxxx.r2.dev/avatar.png",
      "size": 42100,
      "mimeType": "image/png",
      "createdAt": "2026-11-29T08:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 1
  }
}`,
      curlExample: `curl -X GET "http://localhost:5000/api/files?projectId=your_project_id" \\
  -H "Authorization: Bearer <your_jwt_token>"`,
    },

    // 4. Get File Metadata
    {
      id: "get-file",
      category: "files",
      method: "GET",
      path: "/api/files/:id",
      title: "Get File Details",
      description:
        "Fetch detailed metadata, size, MIME type, upload timestamp, and public CDN URL for a single stored asset by ID.",
      auth: "Bearer <token> or x-api-key",
      pathParams: [
        { name: "id", type: "string", required: true, description: "Unique file record ID" },
      ],
      responseStatus: "200 OK",
      responseBody: `{
  "file": {
    "id": "cm7b4x8y10000a89d12345678",
    "originalName": "contract.pdf",
    "filename": "contract-1732876.pdf",
    "url": "https://pub-xxxxxx.r2.dev/contract-1732876.pdf",
    "size": 1048576,
    "mimeType": "application/pdf",
    "createdAt": "2026-11-29T09:12:00.000Z"
  }
}`,
      curlExample: `curl -X GET "http://localhost:5000/api/files/cm7b4x8y10000a89d12345678" \\
  -H "Authorization: Bearer <your_jwt_token>"`,
    },

    // 5. Delete File
    {
      id: "delete-file",
      category: "files",
      method: "DELETE",
      path: "/api/files/:id",
      title: "Delete File & Purge CDN",
      description:
        "Permanently deletes the file record from the database and removes the underlying object from the Cloudflare R2 bucket.",
      auth: "Bearer <token> or x-api-key",
      pathParams: [
        { name: "id", type: "string", required: true, description: "File record ID to delete" },
      ],
      responseStatus: "200 OK",
      responseBody: `{
  "message": "File deleted successfully",
  "deletedId": "cm7b4x8y10000a89d12345678"
}`,
      curlExample: `curl -X DELETE "http://localhost:5000/api/files/cm7b4x8y10000a89d12345678" \\
  -H "Authorization: Bearer <your_jwt_token>"`,
    },

    // 6. Pre-signed Direct Upload URL
    {
      id: "presigned-url",
      category: "files",
      method: "POST",
      path: "/v1/files/signed-upload-url",
      title: "Generate Direct Pre-signed URL",
      description:
        "Generate a temporary pre-signed S3/R2 direct PUT URL. Enables frontend clients to upload large files (up to 5GB) directly to storage without loading your API gateway.",
      auth: "x-api-key: pk_live_...",
      headers: [
        { name: "x-api-key", type: "string", required: true, description: "Your workspace live public API key" },
      ],
      body: [
        { name: "filename", type: "string", required: true, description: "Target filename e.g. 'podcast-ep1.mp4'" },
        { name: "mimeType", type: "string", required: true, description: "Content-Type e.g. 'video/mp4'" },
        { name: "expiresInSeconds", type: "number", required: false, description: "Default: 900 (15 minutes)" },
      ],
      responseStatus: "200 OK",
      responseBody: `{
  "uploadUrl": "https://xxxx.r2.cloudflarestorage.com/bucket/podcast.mp4?X-Amz-Signature=...",
  "publicCdnUrl": "https://pub-xxxxxx.r2.dev/podcast.mp4",
  "expiresAt": "2026-11-29T10:30:00.000Z"
}`,
      curlExample: `curl -X POST "http://localhost:5000/v1/files/signed-upload-url" \\
  -H "x-api-key: ${activeKey}" \\
  -H "Content-Type: application/json" \\
  -d '{"filename": "podcast.mp4", "mimeType": "video/mp4"}'`,
    },

    // 7. Workspaces - List
    {
      id: "list-projects",
      category: "projects",
      method: "GET",
      path: "/api/projects",
      title: "List All Workspaces",
      description:
        "Fetch all storage workspaces belonging to the authenticated account along with associated file counts and API keys.",
      auth: "Bearer <token>",
      headers: [
        { name: "Authorization", type: "string", required: true, description: "Bearer <JWT_TOKEN>" },
      ],
      responseStatus: "200 OK",
      responseBody: `[
  {
    "id": "proj_cm7890a",
    "name": "Production E-Commerce",
    "description": "Product catalog and customer invoices",
    "createdAt": "2026-11-29T00:00:00.000Z",
    "_count": {
      "files": 142,
      "apiKeys": 2
    }
  }
]`,
      curlExample: `curl -X GET "http://localhost:5000/api/projects" \\
  -H "Authorization: Bearer <your_jwt_token>"`,
    },

    // 8. Workspaces - Create
    {
      id: "create-project",
      category: "projects",
      method: "POST",
      path: "/api/projects",
      title: "Create New Workspace",
      description:
        "Create an isolated storage project for a new application. Automatically provisions workspace routing and access rules.",
      auth: "Bearer <token>",
      body: [
        { name: "name", type: "string", required: true, description: "Unique workspace name e.g. 'Mobile App Staging'" },
        { name: "description", type: "string", required: false, description: "Optional project notes or tags" },
      ],
      responseStatus: "201 Created",
      responseBody: `{
  "id": "proj_cm8912b",
  "name": "Mobile App Staging",
  "description": "Staging assets for iOS & Android",
  "createdAt": "2026-11-29T10:20:00.000Z"
}`,
      curlExample: `curl -X POST "http://localhost:5000/api/projects" \\
  -H "Authorization: Bearer <your_jwt_token>" \\
  -H "Content-Type: application/json" \\
  -d '{"name": "Mobile App Staging"}'`,
    },

    // 9. API Keys - List
    {
      id: "list-keys",
      category: "keys",
      method: "GET",
      path: "/api/keys",
      title: "List Active API Keys",
      description:
        "Retrieve all active live keys associated with a specified workspace ID.",
      auth: "Bearer <token>",
      queryParams: [
        { name: "projectId", type: "string", required: true, description: "ID of the workspace" },
      ],
      responseStatus: "200 OK",
      responseBody: `[
  {
    "id": "key_cm7189a",
    "name": "Primary Public Key",
    "key": "pk_live_7c4f92d83e1a0b5c19283746",
    "projectId": "proj_cm7890a",
    "createdAt": "2026-11-29T05:00:00.000Z"
  }
]`,
      curlExample: `curl -X GET "http://localhost:5000/api/keys?projectId=proj_cm7890a" \\
  -H "Authorization: Bearer <your_jwt_token>"`,
    },

    // 10. API Keys - Create
    {
      id: "create-key",
      category: "keys",
      method: "POST",
      path: "/api/keys",
      title: "Generate API Key",
      description:
        "Generate a new live storage key for a project. Returns the fresh key beginning with 'pk_live_'.",
      auth: "Bearer <token>",
      body: [
        { name: "projectId", type: "string", required: true, description: "Target workspace ID" },
        { name: "name", type: "string", required: false, description: "Descriptive label e.g. 'Server Uploader'" },
      ],
      responseStatus: "201 Created",
      responseBody: `{
  "id": "key_cm7290b",
  "name": "Server Uploader",
  "key": "pk_live_9f8e7d6c5b4a3f2e1d0c9b8a",
  "projectId": "proj_cm7890a",
  "createdAt": "2026-11-29T10:25:00.000Z"
}`,
      curlExample: `curl -X POST "http://localhost:5000/api/keys" \\
  -H "Authorization: Bearer <your_jwt_token>" \\
  -H "Content-Type: application/json" \\
  -d '{"projectId": "proj_cm7890a", "name": "Server Uploader"}'`,
    },

    // 11. API Keys - Delete
    {
      id: "delete-key",
      category: "keys",
      method: "DELETE",
      path: "/api/keys/:id",
      title: "Revoke API Key",
      description:
        "Immediately revokes and destroys an API key. Any future upload attempts using this key will receive 401 Unauthorized.",
      auth: "Bearer <token>",
      pathParams: [
        { name: "id", type: "string", required: true, description: "Unique key record ID to revoke" },
      ],
      responseStatus: "200 OK",
      responseBody: `{
  "message": "API key revoked successfully"
}`,
      curlExample: `curl -X DELETE "http://localhost:5000/api/keys/key_cm7189a" \\
  -H "Authorization: Bearer <your_jwt_token>"`,
    },

    // 12. Storage Usage & Metrics
    {
      id: "get-stats",
      category: "analytics",
      method: "GET",
      path: "/api/files/stats",
      title: "Get Storage & Asset Metrics",
      description:
        "Retrieve aggregated metrics including total storage consumed (in MB), total files count, total projects, and active keys.",
      auth: "Bearer <token>",
      responseStatus: "200 OK",
      responseBody: `{
  "totalFiles": 142,
  "totalMB": "48.25",
  "totalProjects": 3,
  "totalKeys": 5,
  "storageProvider": "Cloudflare R2"
}`,
      curlExample: `curl -X GET "http://localhost:5000/api/files/stats" \\
  -H "Authorization: Bearer <your_jwt_token>"`,
    },

    // 13. Health Check
    {
      id: "health-check",
      category: "analytics",
      method: "GET",
      path: "/health",
      title: "System Health & Provider Status",
      description:
        "Public health check endpoint. Reports platform gateway uptime, status, and active storage backend (e.g. Cloudflare R2).",
      auth: "Public (No auth required)",
      responseStatus: "200 OK",
      responseBody: `{
  "status": "ok",
  "storageProvider": "Cloudflare R2",
  "timestamp": "2026-11-29T10:30:00.000Z"
}`,
      curlExample: `curl -X GET "http://localhost:5000/health"`,
    },
  ];

  // Filtering
  const filteredEndpoints = useMemo(() => {
    return endpoints.filter((ep) => {
      const matchesCategory =
        selectedCategory === "all" || ep.category === selectedCategory;
      const matchesSearch =
        ep.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ep.path.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ep.method.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ep.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [endpoints, selectedCategory, searchQuery]);

  return (
    <div className="flex-1 bg-white text-zinc-950 font-sans">
      {/* HEADER SECTION */}
      <section className="bg-gradient-to-b from-[#EEEAFB]/60 via-white to-white border-b border-zinc-100 pt-16 pb-12 px-6 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-indigo-200/60 px-3.5 py-1 text-xs font-semibold text-indigo-700 shadow-xs mb-4">
                <Code className="w-3.5 h-3.5" />
                <span>REST API Specification</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 font-heading">
                Cloudoo API Reference
              </h1>
              <p className="mt-2 text-sm text-zinc-600 max-w-2xl leading-relaxed">
                Complete documentation for integrating file uploads, managing workspaces, issuing keys, and retrieving instant public CDN links.
              </p>
            </div>

            {/* Quick Stats Pill */}
            <div className="flex items-center gap-3 bg-white border border-zinc-200 rounded-2xl p-3 shadow-xs">
              <div className="flex items-center gap-2 px-2 text-xs text-zinc-600">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Base URL:</span>
                <code className="font-mono bg-zinc-100 px-1.5 py-0.5 rounded text-zinc-900 font-semibold">
                  http://localhost:5000
                </code>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTAINER */}
      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* CONTROLS (SEARCH & CATEGORIES) */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8">
          {/* Categories Pill Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? "bg-zinc-950 text-white shadow-xs"
                      : "bg-zinc-100/80 hover:bg-zinc-200 text-zinc-700"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search endpoint or method..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-zinc-200 rounded-xl pl-9 pr-4 py-2 text-xs text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-xs"
            />
          </div>
        </div>

        {/* RESULTS COUNT */}
        <div className="flex items-center justify-between text-xs text-zinc-500 mb-6">
          <span>
            Showing <strong>{filteredEndpoints.length}</strong> endpoint
            {filteredEndpoints.length === 1 ? "" : "s"}
          </span>
          <span className="text-zinc-400">
            Authentication via <code className="text-zinc-700 font-mono">x-api-key</code> or <code className="text-zinc-700 font-mono">Bearer &lt;token&gt;</code>
          </span>
        </div>

        {/* ENDPOINTS LIST */}
        <div className="space-y-8">
          {filteredEndpoints.map((ep) => (
            <EndpointCard
              key={ep.id}
              endpoint={ep}
              onCopy={handleCopy}
              copiedId={copiedId}
            />
          ))}

          {filteredEndpoints.length === 0 && (
            <div className="text-center py-16 border border-dashed border-zinc-200 rounded-3xl">
              <Code className="w-8 h-8 text-zinc-300 mx-auto mb-3" />
              <div className="text-sm font-semibold text-zinc-700 mb-1">
                No matching endpoints found
              </div>
              <p className="text-xs text-zinc-400">
                Try searching for something else like "upload", "keys", or "projects".
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function EndpointCard({ endpoint, onCopy, copiedId }) {
  const [activeTab, setActiveTab] = useState("response");

  const methodColors = {
    POST: "bg-emerald-50 text-emerald-700 border-emerald-200",
    GET: "bg-blue-50 text-blue-700 border-blue-200",
    DELETE: "bg-rose-50 text-rose-700 border-rose-200",
    PATCH: "bg-amber-50 text-amber-700 border-amber-200",
  }[endpoint.method] || "bg-zinc-50 text-zinc-700 border-zinc-200";

  return (
    <div
      id={endpoint.id}
      className="bg-white border border-zinc-200/90 rounded-2xl overflow-hidden shadow-xs hover:border-zinc-300 transition-all"
    >
      {/* Top Bar / Endpoint Signature */}
      <div className="p-5 sm:p-6 border-b border-zinc-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`px-2.5 py-1 text-xs font-bold rounded-lg border font-mono ${methodColors}`}
          >
            {endpoint.method}
          </span>
          <span className="font-mono text-sm sm:text-base font-semibold text-zinc-900">
            {endpoint.path}
          </span>
          <button
            onClick={() => onCopy(endpoint.path, `path-${endpoint.id}`)}
            className="text-zinc-400 hover:text-zinc-700 transition-colors cursor-pointer p-1 rounded"
            title="Copy path"
          >
            {copiedId === `path-${endpoint.id}` ? (
              <Check className="w-3.5 h-3.5 text-emerald-600" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-500 bg-zinc-50 border border-zinc-200/60 px-2.5 py-1 rounded-full">
            <Shield className="w-3 h-3 text-indigo-500" />
            <span>{endpoint.auth}</span>
          </span>
        </div>
      </div>

      {/* Description & Parameters Body */}
      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Metadata, Headers, Parameters */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <h3 className="text-base font-bold text-zinc-950 mb-1.5">
              {endpoint.title}
            </h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              {endpoint.description}
            </p>
          </div>

          {/* Headers */}
          {endpoint.headers && (
            <div>
              <div className="text-[11px] uppercase font-bold text-zinc-400 tracking-wider mb-2">
                Headers
              </div>
              <div className="bg-zinc-50/70 border border-zinc-200/70 rounded-xl overflow-hidden">
                <table className="w-full text-left text-xs">
                  <tbody className="divide-y divide-zinc-200/60 font-mono">
                    {endpoint.headers.map((h) => (
                      <tr key={h.name} className="divide-x divide-zinc-200/60">
                        <td className="p-2.5 font-semibold text-zinc-900 w-1/3">
                          {h.name}
                          {h.required && <span className="text-rose-500 ml-1">*</span>}
                        </td>
                        <td className="p-2.5 text-zinc-500 font-sans text-[11px]">
                          {h.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Request Body / Form Data */}
          {endpoint.body && (
            <div>
              <div className="text-[11px] uppercase font-bold text-zinc-400 tracking-wider mb-2">
                Request Body
              </div>
              <div className="bg-zinc-50/70 border border-zinc-200/70 rounded-xl overflow-hidden">
                <table className="w-full text-left text-xs">
                  <tbody className="divide-y divide-zinc-200/60 font-mono">
                    {endpoint.body.map((b) => (
                      <tr key={b.name} className="divide-x divide-zinc-200/60">
                        <td className="p-2.5 font-semibold text-zinc-900 w-1/3">
                          {b.name}
                          {b.required && <span className="text-rose-500 ml-1">*</span>}
                        </td>
                        <td className="p-2.5 text-zinc-500 font-sans text-[11px]">
                          <span className="font-mono text-zinc-400 text-[10px] block mb-0.5">
                            {b.type}
                          </span>
                          {b.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Query Parameters */}
          {endpoint.queryParams && (
            <div>
              <div className="text-[11px] uppercase font-bold text-zinc-400 tracking-wider mb-2">
                Query Parameters
              </div>
              <div className="bg-zinc-50/70 border border-zinc-200/70 rounded-xl overflow-hidden">
                <table className="w-full text-left text-xs">
                  <tbody className="divide-y divide-zinc-200/60 font-mono">
                    {endpoint.queryParams.map((q) => (
                      <tr key={q.name} className="divide-x divide-zinc-200/60">
                        <td className="p-2.5 font-semibold text-zinc-900 w-1/3">
                          {q.name}
                          {q.required && <span className="text-rose-500 ml-1">*</span>}
                        </td>
                        <td className="p-2.5 text-zinc-500 font-sans text-[11px]">
                          <span className="font-mono text-zinc-400 text-[10px] block mb-0.5">
                            {q.type}
                          </span>
                          {q.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Right: cURL / Response Viewer */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-800 flex-1 flex flex-col">
            {/* Box Header */}
            <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2 bg-zinc-900/60">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab("response")}
                  className={`text-[11px] font-semibold px-2 py-1 rounded transition-colors cursor-pointer ${
                    activeTab === "response"
                      ? "bg-zinc-800 text-white"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  Response ({endpoint.responseStatus})
                </button>
                <button
                  onClick={() => setActiveTab("curl")}
                  className={`text-[11px] font-semibold px-2 py-1 rounded transition-colors cursor-pointer ${
                    activeTab === "curl"
                      ? "bg-zinc-800 text-white"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  cURL Request
                </button>
              </div>

              <button
                onClick={() =>
                  onCopy(
                    activeTab === "response"
                      ? endpoint.responseBody
                      : endpoint.curlExample,
                    `${endpoint.id}-${activeTab}`
                  )
                }
                className="text-xs text-zinc-400 hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
                title="Copy code"
              >
                {copiedId === `${endpoint.id}-${activeTab}` ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400 text-[10px]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span className="text-[10px]">Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Box Content */}
            <div className="p-4 flex-1 overflow-x-auto">
              <pre className="text-xs font-mono leading-relaxed text-zinc-300">
                {activeTab === "response"
                  ? endpoint.responseBody
                  : endpoint.curlExample}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
