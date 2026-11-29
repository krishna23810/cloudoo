import React from "react";

export default function FilesTab({
  files,
  isUploading,
  uploadMessage,
  copiedFileId,
  onFileUpload,
  onCopyLink,
  onDeleteFile,
}) {
  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-950">Files & Assets</h2>
          <p className="text-sm text-slate-600 mt-1">
            Browse, preview, and copy public URLs for files uploaded across your applications.
          </p>
        </div>

        <label className="bg-slate-950 hover:bg-slate-800 text-white rounded-full px-5 py-2 text-sm font-semibold cursor-pointer transition-all inline-flex items-center gap-2">
          {isUploading ? "Uploading..." : "+ Upload New File"}
          <input
            type="file"
            onChange={onFileUpload}
            disabled={isUploading}
            className="hidden"
          />
        </label>
      </div>

      {uploadMessage && (
        <div className="mb-5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-semibold flex items-center gap-2">
          ✓ {uploadMessage}
        </div>
      )}

      {files.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-16 text-center">
          <h3 className="text-lg font-bold text-slate-950 mb-2">No files uploaded yet</h3>
          <p className="text-sm text-slate-500 mb-6 max-w-sm mx-auto">
            Upload your first file using the button above or call the API endpoint with your public key.
          </p>
          <label className="bg-slate-950 text-white rounded-full px-5 py-2 text-sm font-semibold cursor-pointer">
            Upload file now
            <input type="file" onChange={onFileUpload} className="hidden" />
          </label>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto shadow-xs">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-6 font-semibold">File Name</th>
                <th className="py-3.5 px-4 font-semibold">MIME Type</th>
                <th className="py-3.5 px-4 font-semibold">Size</th>
                <th className="py-3.5 px-4 font-semibold">Uploaded</th>
                <th className="py-3.5 px-6 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {files.map((f) => (
                <tr key={f.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-4 px-6 font-semibold text-slate-900 truncate max-w-xs">
                    {f.originalName}
                  </td>
                  <td className="py-4 px-4 text-slate-500">
                    <span className="bg-slate-100 text-slate-700 font-mono text-xs px-2.5 py-1 rounded-md">
                      {f.mimeType}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-slate-600">
                    {(f.size / (1024 * 1024)).toFixed(2)} MB
                  </td>
                  <td className="py-4 px-4 text-slate-400 text-xs">
                    {new Date(f.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        onClick={() => onCopyLink(f.url, f.id)}
                        className="bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 rounded-full px-3.5 py-1 text-xs font-semibold cursor-pointer"
                      >
                        {copiedFileId === f.id ? "✓ Copied!" : "Copy Link"}
                      </button>
                      <a
                        href={f.url}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 rounded-full px-3.5 py-1 text-xs font-semibold cursor-pointer"
                      >
                        Preview ↗
                      </a>
                      <button
                        onClick={() => onDeleteFile(f.id)}
                        className="text-rose-600 hover:bg-rose-50 border border-rose-200 rounded-full px-3 py-1 text-xs font-semibold cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
