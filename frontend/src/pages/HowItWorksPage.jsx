import React, { useState } from "react";
import { Link } from "react-router";
import {
  Key,
  Boxes,
  CloudUpload,
  Globe,
  FileCode,
  Check,
  Copy,
  Terminal,
  ArrowRight,
  ShieldCheck,
  Folder,
  Eye,
  Trash2,
  Sparkles,
} from "lucide-react";
import { useCloud } from "../context/CloudContext.jsx";

export default function HowItWorksPage() {
  const { user } = useCloud();
  const [activeTab, setActiveTab] = useState("javascript");
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const snippets = {
    javascript: `// Upload from React / Next.js / Browser JavaScript
const uploadFile = async (fileInput) => {
  const formData = new FormData();
  formData.append("file", fileInput.files[0]);

  const response = await fetch("http://localhost:5000/v1/files/upload", {
    method: "POST",
    headers: {
      "x-api-key": "pk_live_your_actual_key_here",
    },
    body: formData,
  });

  const data = await response.json();
  console.log("File uploaded successfully:", data.file.url);
  // Example output: https://pub-xxxx.r2.dev/photo-1732867.png
  return data.file.url;
};`,

    curl: `# 1-line cURL test directly from your terminal
curl -X POST "http://localhost:5000/v1/files/upload" \\
  -H "x-api-key: pk_live_your_actual_key_here" \\
  -F "file=@/path/to/your/image.png"

# Response returns instant public CDN link:
# { "success": true, "file": { "url": "https://pub-xxxx.r2.dev/..." } }`,

    nodejs: `// Node.js (Express / Backend with fetch or axios)
import fs from "fs";
import FormData from "form-data";
import axios from "axios";

async function sendToCloudoo(filePath) {
  const form = new FormData();
  form.append("file", fs.createReadStream(filePath));

  const response = await axios.post("http://localhost:5000/v1/files/upload", form, {
    headers: {
      ...form.getHeaders(),
      "x-api-key": process.env.CLOUDOO_API_KEY,
    },
  });

  console.log("Permanent URL:", response.data.file.url);
  return response.data.file.url;
}`,

    python: `# Python with requests
import requests

def upload_asset(file_path):
    url = "http://localhost:5000/v1/files/upload"
    headers = {
        "x-api-key": "pk_live_your_actual_key_here"
    }
    
    with open(file_path, "rb") as f:
        files = {"file": f}
        response = requests.post(url, headers=headers, files=files)
        
    data = response.json()
    print("CDN URL:", data["file"]["url"])
    return data["file"]["url"]`,

    html: `<!-- Standard HTML Form directly to Cloudoo -->
<form action="http://localhost:5000/v1/files/upload" method="POST" enctype="multipart/form-data">
  <!-- Note: We recommend JavaScript fetch so you keep your API key secure -->
  <input type="file" name="file" required />
  <button type="submit">Upload File</button>
</form>`,
  };

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(snippets[activeTab]);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  return (
    <div className="flex-1 bg-white text-zinc-950 font-sans">
      {/* HERO SECTION */}
      <section className="bg-gradient-to-b from-[#EEEAFB]/60 via-white to-white border-b border-zinc-100 pt-20 pb-16 px-6 sm:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white border border-indigo-200/60 px-3.5 py-1 text-xs font-semibold text-indigo-700 shadow-xs mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Developer Guide & Tutorial</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950 mb-6 font-heading leading-tight">
            How to use Cloudoo
          </h1>

          <p className="text-base sm:text-lg text-zinc-600 max-w-2xl mx-auto leading-relaxed mb-8">
            Start uploading and serving assets in under 2 minutes. Zero S3 bucket configuration, zero CORS troubleshooting, and zero IAM complexity.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to={user ? "/keys" : "/register"}
              className="bg-zinc-950 hover:bg-zinc-800 text-white rounded-full px-6 py-3 text-xs font-semibold transition-all shadow-md inline-flex items-center gap-2"
            >
              Get your API key →
            </Link>
            <a
              href="#step-1"
              className="bg-white hover:bg-zinc-50 text-zinc-800 border border-zinc-300 rounded-full px-5 py-3 text-xs font-semibold transition-colors"
            >
              Read step-by-step guide ↓
            </a>
          </div>
        </div>
      </section>

      {/* QUICK 4-STEP OVERVIEW CARDS */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className="text-[11px] font-bold text-indigo-600 uppercase tracking-widest mb-2">
            The Flow
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
            From zero to permanent CDN URL in 4 steps
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-6 bg-zinc-50/70 border border-zinc-200/80 rounded-2xl relative">
            <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center mb-4">
              1
            </div>
            <h3 className="text-sm font-bold text-zinc-950 mb-1.5">Create Key</h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Sign up in 5 seconds to instantly receive your first <code className="text-zinc-800 font-mono bg-zinc-200/60 px-1 py-0.5 rounded">pk_live_...</code> key.
            </p>
          </div>

          <div className="p-6 bg-zinc-50/70 border border-zinc-200/80 rounded-2xl relative">
            <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center mb-4">
              2
            </div>
            <h3 className="text-sm font-bold text-zinc-950 mb-1.5">Send Request</h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Make a single <code className="text-zinc-800 font-mono bg-zinc-200/60 px-1 py-0.5 rounded">POST</code> request with your file and key attached.
            </p>
          </div>

          <div className="p-6 bg-zinc-50/70 border border-zinc-200/80 rounded-2xl relative">
            <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center mb-4">
              3
            </div>
            <h3 className="text-sm font-bold text-zinc-950 mb-1.5">Get CDN Link</h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Receive a fast, globally cached CDN URL immediately in the JSON response.
            </p>
          </div>

          <div className="p-6 bg-zinc-50/70 border border-zinc-200/80 rounded-2xl relative">
            <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center mb-4">
              4
            </div>
            <h3 className="text-sm font-bold text-zinc-950 mb-1.5">Use Anywhere</h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Save the link in your database, embed it in your apps, or share it worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* DETAILED STEP BY STEP GUIDE */}
      <section className="max-w-4xl mx-auto px-6 pb-20 space-y-16">
        {/* STEP 1 */}
        <div id="step-1" className="pt-8 border-t border-zinc-100">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-xl bg-zinc-950 text-white font-bold text-sm flex items-center justify-center">
              01
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Account & Credentials
            </span>
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-zinc-950 mb-3">
            Step 1: Get your API Key
          </h2>

          <p className="text-sm text-zinc-600 leading-relaxed mb-5">
            To start uploading, you need an API key. Your API key tells Cloudoo which project your files belong to.
          </p>

          <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-5 mb-5 space-y-3">
            <div className="flex items-start gap-3">
              <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <p className="text-xs text-zinc-700">
                <strong>Instant generation:</strong> When you register on Cloudoo, a default workspace and your first primary key are created automatically.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <p className="text-xs text-zinc-700">
                <strong>Format:</strong> All live keys start with <code className="bg-white border border-zinc-200 px-1.5 py-0.5 rounded font-mono text-zinc-900">pk_live_...</code>.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <p className="text-xs text-zinc-700">
                <strong>Where to view it:</strong> Visit your <Link to="/keys" className="text-indigo-600 font-semibold hover:underline">API Keys Page</Link> at any time to copy or create new keys.
              </p>
            </div>
          </div>

          {/* Visual Key Card Mockup */}
          <div className="bg-white border border-zinc-300 rounded-2xl p-4 flex items-center justify-between gap-4 shadow-xs">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
                <Key className="w-4 h-4 text-indigo-600" />
              </div>
              <div className="truncate">
                <div className="text-xs font-semibold text-zinc-900">Primary Public Key</div>
                <div className="font-mono text-xs text-zinc-500 truncate">pk_live_7c4f92d83e1a0b5c...</div>
              </div>
            </div>
            <Link
              to={user ? "/keys" : "/register"}
              className="text-xs font-semibold bg-zinc-100 hover:bg-zinc-200 text-zinc-800 px-3 py-1.5 rounded-lg shrink-0 transition-colors"
            >
              {user ? "View your key →" : "Sign up to get key →"}
            </Link>
          </div>
        </div>

        {/* STEP 2 */}
        <div id="step-2" className="pt-8 border-t border-zinc-100">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-xl bg-zinc-950 text-white font-bold text-sm flex items-center justify-center">
              02
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Workspace Structure
            </span>
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-zinc-950 mb-3">
            Step 2: Organize with Workspaces (Projects)
          </h2>

          <p className="text-sm text-zinc-600 leading-relaxed mb-5">
            You don't want your mobile app avatar uploads mixing with your personal blog's PDFs. In Cloudoo, you can create dedicated <strong>Workspaces</strong> for each of your applications.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            <div className="p-4 rounded-xl border border-zinc-200 bg-white">
              <div className="w-7 h-7 rounded-lg bg-zinc-100 flex items-center justify-center mb-2.5">
                <Boxes className="w-3.5 h-3.5 text-zinc-700" />
              </div>
              <div className="text-xs font-bold text-zinc-900 mb-1">E-Commerce Store</div>
              <div className="text-[11px] text-zinc-500">Product images & catalog files</div>
            </div>

            <div className="p-4 rounded-xl border border-zinc-200 bg-white">
              <div className="w-7 h-7 rounded-lg bg-zinc-100 flex items-center justify-center mb-2.5">
                <Boxes className="w-3.5 h-3.5 text-zinc-700" />
              </div>
              <div className="text-xs font-bold text-zinc-900 mb-1">Mobile App</div>
              <div className="text-[11px] text-zinc-500">User avatars & voice memos</div>
            </div>

            <div className="p-4 rounded-xl border border-zinc-200 bg-white">
              <div className="w-7 h-7 rounded-lg bg-zinc-100 flex items-center justify-center mb-2.5">
                <Boxes className="w-3.5 h-3.5 text-zinc-700" />
              </div>
              <div className="text-xs font-bold text-zinc-900 mb-1">Internal Documents</div>
              <div className="text-[11px] text-zinc-500">PDFs, contracts, and archives</div>
            </div>
          </div>
          <p className="text-xs text-zinc-500">
            Each workspace gets its own isolated file directory and separate API keys so you can rotate or delete keys without affecting other apps.
          </p>
        </div>

        {/* STEP 3 */}
        <div id="step-3" className="pt-8 border-t border-zinc-100">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-xl bg-zinc-950 text-white font-bold text-sm flex items-center justify-center">
              03
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Code Integration
            </span>
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-zinc-950 mb-3">
            Step 3: Upload files from your code
          </h2>

          <p className="text-sm text-zinc-600 leading-relaxed mb-6">
            Whenever your user submits a file in your application, send a multipart upload request to the Cloudoo endpoint:
          </p>

          {/* Endpoint Specification Badge */}
          <div className="bg-zinc-950 text-white rounded-2xl p-4 sm:p-5 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="text-[10px] uppercase font-bold tracking-widest text-zinc-400 mb-1">
                Upload Endpoint
              </div>
              <div className="font-mono text-sm text-emerald-400 font-semibold flex items-center gap-2">
                <span className="bg-emerald-500/20 text-emerald-300 text-xs px-2 py-0.5 rounded">POST</span>
                <span>http://localhost:5000/v1/files/upload</span>
              </div>
            </div>
            <div className="text-xs text-zinc-400 font-mono">
              Header: <span className="text-zinc-200">x-api-key: pk_live_...</span>
            </div>
          </div>

          {/* Code Tabs */}
          <div className="bg-zinc-950 rounded-2xl border border-zinc-800 overflow-hidden shadow-xl">
            {/* Tab Header */}
            <div className="flex items-center justify-between border-b border-zinc-800 px-4 pt-3 pb-2 bg-zinc-900/60">
              <div className="flex items-center gap-2 overflow-x-auto">
                {[
                  { id: "javascript", label: "JavaScript / React" },
                  { id: "curl", label: "cURL (Terminal)" },
                  { id: "nodejs", label: "Node.js (Backend)" },
                  { id: "python", label: "Python" },
                  { id: "html", label: "HTML Form" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                      activeTab === tab.id
                        ? "bg-zinc-800 text-white font-semibold"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <button
                onClick={handleCopyCode}
                className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white px-2.5 py-1 rounded bg-zinc-800/80 transition-colors cursor-pointer shrink-0"
              >
                {copiedSnippet ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Code Body */}
            <pre className="p-5 text-xs leading-relaxed font-mono text-zinc-200 overflow-x-auto">
              {snippets[activeTab]}
            </pre>
          </div>
        </div>

        {/* STEP 4 */}
        <div id="step-4" className="pt-8 border-t border-zinc-100">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-xl bg-zinc-950 text-white font-bold text-sm flex items-center justify-center">
              04
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Public CDN Delivery
            </span>
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-zinc-950 mb-3">
            Step 4: Use the permanent CDN link in your app
          </h2>

          <p className="text-sm text-zinc-600 leading-relaxed mb-4">
            As soon as Cloudoo receives the file, it returns a JSON response containing the public URL:
          </p>

          <div className="bg-zinc-900 rounded-2xl p-5 mb-5 font-mono text-xs text-zinc-200 border border-zinc-800">
            <div className="text-[10px] text-zinc-500 uppercase tracking-widest mb-2 font-sans font-semibold">
              Sample Success Response (Status 201)
            </div>
            <pre className="text-emerald-400 overflow-x-auto leading-relaxed">
{`{
  "message": "File uploaded successfully!",
  "file": {
    "id": "cm7829a1...",
    "originalName": "company-logo.png",
    "url": "https://pub-your-bucket.r2.dev/company-logo-174082.png",
    "size": 42150,
    "mimeType": "image/png",
    "createdAt": "2026-11-29T10:00:00.000Z"
  }
}`}
            </pre>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-zinc-900">How to use this URL:</h3>
            <ul className="space-y-2 text-xs text-zinc-600">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Store in your database:</strong> Save <code className="bg-zinc-100 px-1 py-0.5 rounded text-zinc-800 font-mono">data.file.url</code> in your user, post, product, or attachment record in PostgreSQL, MongoDB, or MySQL.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Embed in frontend:</strong> Render directly via <code className="bg-zinc-100 px-1 py-0.5 rounded text-zinc-800 font-mono">{`<img src={user.avatarUrl} />`}</code>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Permanent & Global:</strong> The file is served globally via edge CDN caches with zero download bandwidth fees.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* STEP 5 */}
        <div id="step-5" className="pt-8 border-t border-zinc-100">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-xl bg-zinc-950 text-white font-bold text-sm flex items-center justify-center">
              05
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Dashboard Management
            </span>
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-zinc-950 mb-3">
            Step 5: View, Search, and Delete files in the Console
          </h2>

          <p className="text-sm text-zinc-600 leading-relaxed mb-6">
            You don't need to write custom backend code just to see what has been uploaded. Cloudoo includes a built-in graphical dashboard:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="p-4 rounded-xl border border-zinc-200 bg-white">
              <div className="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center mb-2.5">
                <Eye className="w-3.5 h-3.5 text-indigo-600" />
              </div>
              <div className="text-xs font-bold text-zinc-900 mb-1">Preview Any File</div>
              <p className="text-[11px] text-zinc-500">Click any image to preview full-screen or copy its CDN link with 1 click.</p>
            </div>

            <div className="p-4 rounded-xl border border-zinc-200 bg-white">
              <div className="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center mb-2.5">
                <Folder className="w-3.5 h-3.5 text-indigo-600" />
              </div>
              <div className="text-xs font-bold text-zinc-900 mb-1">Filter by Workspace</div>
              <p className="text-[11px] text-zinc-500">Switch workspaces seamlessly from the dropdown to see assets per project.</p>
            </div>

            <div className="p-4 rounded-xl border border-zinc-200 bg-white">
              <div className="w-7 h-7 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center mb-2.5">
                <Trash2 className="w-3.5 h-3.5 text-rose-600" />
              </div>
              <div className="text-xs font-bold text-zinc-900 mb-1">1-Click Deletion</div>
              <p className="text-[11px] text-zinc-500">Remove unused assets from storage anytime directly from the table.</p>
            </div>
          </div>

          <div className="text-center sm:text-left">
            <Link
              to="/files"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900"
            >
              Go to File Manager →
            </Link>
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-zinc-50 border-t border-zinc-200/80 py-16 px-6 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-[11px] font-bold text-indigo-600 uppercase tracking-widest mb-1.5">
              Troubleshooting & Questions
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
              Common questions developers ask
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-zinc-200">
              <h3 className="text-sm font-bold text-zinc-950 mb-2">
                What file types can I upload?
              </h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Cloudoo accepts images (PNG, JPG, SVG, WebP, GIF), documents (PDF, DOCX, TXT), audio, videos, and compressed archives.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-zinc-200">
              <h3 className="text-sm font-bold text-zinc-950 mb-2">
                Are the uploaded files public?
              </h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Yes. The returned CDN URL is publicly accessible without requiring credentials. Perfect for user avatars, blog images, and public downloads.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-zinc-200">
              <h3 className="text-sm font-bold text-zinc-950 mb-2">
                What is the file size limit?
              </h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                By default, the REST upload gateway allows files up to 50MB per upload request.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-zinc-200">
              <h3 className="text-sm font-bold text-zinc-950 mb-2">
                How do I revoke a compromised key?
              </h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Head to the <strong>API Keys</strong> page, click <em>Revoke</em> on the key, and generate a replacement with one click.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="py-20 px-6 sm:px-8 text-center max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-950 mb-3">
          Ready to upload your first file?
        </h2>
        <p className="text-sm text-zinc-600 max-w-md mx-auto mb-8">
          Get your instant live API key now and connect your application in minutes.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to={user ? "/keys" : "/register"}
            className="bg-zinc-950 hover:bg-zinc-800 text-white rounded-full px-6 py-3 text-xs font-semibold transition-all shadow-md inline-flex items-center gap-2"
          >
            {user ? "View your API Keys →" : "Get your API key →"}
          </Link>
          <Link
            to="/"
            className="rounded-full border border-zinc-300 bg-white px-5 py-3 text-xs font-semibold text-zinc-800 hover:bg-zinc-50 transition-colors"
          >
            Back to homepage
          </Link>
        </div>
      </section>
    </div>
  );
}
