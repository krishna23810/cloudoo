import React, { useState } from "react";

export default function SnippetsTab({ apiKey, copiedSnippet, onCopySnippet }) {
  const [selectedLang, setSelectedLang] = useState("curl");
  const activeKey = apiKey || "pk_live_your_public_key_here";
  const apiEndpoint = `${window.location.origin.replace("5173", "5000").replace("3000", "5000")}/v1/files/upload`;

  const getCode = (lang) => {
    switch (lang) {
      case "curl":
        return `# 1-line upload from any terminal or shell script\ncurl -X POST "${apiEndpoint}" \\\n  -H "x-api-key: ${activeKey}" \\\n  -F "file=@/path/to/your/photo.png"`;
      case "javascript":
        return `// Upload from any frontend JavaScript or React app\nasync function uploadFile(file) {\n  const formData = new FormData();\n  formData.append("file", file);\n\n  const response = await fetch("${apiEndpoint}", {\n    method: "POST",\n    headers: {\n      "x-api-key": "${activeKey}",\n    },\n    body: formData,\n  });\n\n  const data = await response.json();\n  console.log("Uploaded URL:", data.file.url);\n  return data.file.url;\n}`;
      case "react":
        return `// React Drop-in Hook\nimport React, { useState } from 'react';\n\nexport function Uploader() {\n  const [url, setUrl] = useState('');\n  const [loading, setLoading] = useState(false);\n\n  const handleUpload = async (e) => {\n    const file = e.target.files[0];\n    if (!file) return;\n    setLoading(true);\n\n    const fd = new FormData();\n    fd.append('file', file);\n\n    const res = await fetch('${apiEndpoint}', {\n      method: 'POST',\n      headers: { 'x-api-key': '${activeKey}' },\n      body: fd\n    });\n    const data = await res.json();\n    setUrl(data.file.url);\n    setLoading(false);\n  };\n\n  return (\n    <div>\n      <input type="file" onChange={handleUpload} disabled={loading} />\n      {url && <img src={url} alt="Uploaded" width="200" />}\n    </div>\n  );\n}`;
      case "nodejs":
        return `// Node.js backend upload (Axios + FormData)\nimport axios from 'axios';\nimport FormData from 'form-data';\nimport fs from 'fs';\n\nconst form = new FormData();\nform.append('file', fs.createReadStream('./document.pdf'));\n\nconst response = await axios.post('${apiEndpoint}', form, {\n  headers: {\n    ...form.getHeaders(),\n    'x-api-key': '${activeKey}',\n  },\n});\n\nconsole.log('Public CDN URL:', response.data.file.url);`;
      default:
        return "";
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-extrabold text-slate-950">Integration Snippets</h2>
        <p className="text-sm text-slate-600 mt-1">
          Copy and paste directly into your secondary applications. Your public API key is automatically embedded.
        </p>
      </div>

      <div className="flex gap-2 mb-4">
        {["curl", "javascript", "react", "nodejs"].map((lang) => (
          <button
            key={lang}
            onClick={() => setSelectedLang(lang)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize cursor-pointer transition-all ${
              selectedLang === lang
                ? "bg-slate-950 text-white"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            {lang === "curl" ? "cURL" : lang === "nodejs" ? "Node.js" : lang}
          </button>
        ))}
      </div>

      <div className="bg-[#080c14] border border-slate-800 rounded-2xl p-6 text-slate-200 font-mono text-xs sm:text-sm overflow-x-auto relative shadow-md">
        <div className="flex justify-between items-center mb-4 text-xs text-slate-400 border-b border-slate-800 pb-3 font-sans">
          <span>ENDPOINT: POST /v1/files/upload</span>
          <button
            onClick={() => onCopySnippet(getCode(selectedLang))}
            className="bg-slate-800 hover:bg-slate-700 text-white px-3.5 py-1.5 rounded-lg text-xs font-sans cursor-pointer transition-all"
          >
            {copiedSnippet ? "✓ Copied to clipboard!" : "Copy Code"}
          </button>
        </div>
        <pre className="leading-relaxed whitespace-pre-wrap font-mono">
          {getCode(selectedLang)}
        </pre>
      </div>
    </div>
  );
}
